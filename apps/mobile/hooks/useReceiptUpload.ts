import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';
import { processImage, validateImageQuality } from '../utils/imageProcessing';
import {
  uploadReceipt,
  pollReceiptStatus,
  confirmReceipt,
} from '../services/receiptService';
import { Receipt, OCRResult, ExpenseCategory } from '../types/receipt';

export interface UploadState {
  loading: boolean;
  uploading: boolean;
  processing: boolean;
  progress: number;
  error: string | null;
  receipt: Receipt | null;
}

export function useReceiptUpload() {
  const [state, setState] = useState<UploadState>({
    loading: false,
    uploading: false,
    processing: false,
    progress: 0,
    error: null,
    receipt: null,
  });

  const resetState = useCallback(() => {
    setState({
      loading: false,
      uploading: false,
      processing: false,
      progress: 0,
      error: null,
      receipt: null,
    });
  }, []);

  const handleError = useCallback((error: Error, defaultMessage: string) => {
    console.error(defaultMessage, error);
    setState((prev) => ({
      ...prev,
      loading: false,
      uploading: false,
      processing: false,
      error: error.message || defaultMessage,
    }));
  }, []);

  const processReceiptImage = useCallback(
    async (imageUri: string) => {
      try {
        setState((prev) => ({
          ...prev,
          loading: true,
          uploading: true,
          error: null,
        }));

        // Process and validate image
        const processedImage = await processImage(imageUri);
        const validation = validateImageQuality(processedImage);

        if (!validation.valid) {
          throw new Error(validation.message);
        }

        // Upload image
        setState((prev) => ({ ...prev, uploading: true }));
        const uploadResponse = await uploadReceipt(
          processedImage.uri,
          (progress) => {
            setState((prev) => ({ ...prev, progress: progress.percentage }));
          }
        );

        // Poll for processing status
        setState((prev) => ({
          ...prev,
          uploading: false,
          processing: true,
          progress: 0,
        }));

        const statusResponse = await pollReceiptStatus(uploadResponse.id);

        if (statusResponse.status === 'failed') {
          throw new Error(statusResponse.error || 'OCR processing failed');
        }

        // Create receipt object
        const receipt: Receipt = {
          id: uploadResponse.id,
          imageUri: processedImage.uri,
          ocrResult: statusResponse.ocrResult,
          status: 'completed',
          createdAt: new Date().toISOString(),
        };

        setState({
          loading: false,
          uploading: false,
          processing: false,
          progress: 100,
          error: null,
          receipt,
        });

        return receipt;
      } catch (error) {
        handleError(error as Error, 'Failed to process receipt');
        throw error;
      }
    },
    [handleError]
  );

  const capturePhoto = useCallback(async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        await processReceiptImage(result.assets[0].uri);
      }
    } catch (error) {
      handleError(error as Error, 'Failed to capture photo');
    }
  }, [processReceiptImage, handleError]);

  const pickFromGallery = useCallback(async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        await processReceiptImage(result.assets[0].uri);
      }
    } catch (error) {
      handleError(error as Error, 'Failed to pick image from gallery');
    }
  }, [processReceiptImage, handleError]);

  const confirmReceiptWithCategory = useCallback(
    async (
      receiptId: string,
      category: ExpenseCategory,
      ocrResult: OCRResult
    ) => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const confirmedReceipt = await confirmReceipt(
          receiptId,
          category,
          ocrResult
        );

        setState((prev) => ({
          ...prev,
          loading: false,
          receipt: confirmedReceipt,
        }));

        return confirmedReceipt;
      } catch (error) {
        handleError(error as Error, 'Failed to confirm receipt');
        throw error;
      }
    },
    [handleError]
  );

  const retryUpload = useCallback(() => {
    if (state.receipt?.imageUri) {
      processReceiptImage(state.receipt.imageUri);
    }
  }, [state.receipt, processReceiptImage]);

  return {
    state,
    capturePhoto,
    pickFromGallery,
    confirmReceiptWithCategory,
    retryUpload,
    resetState,
  };
}
