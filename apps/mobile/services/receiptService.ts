import * as FileSystem from 'expo-file-system';
import {
  Receipt,
  ReceiptUploadResponse,
  ReceiptStatusResponse,
  OCRResult,
} from '../types/receipt';

// In a real app, this would come from environment variables
const API_BASE_URL =
  process.env.API_BASE_URL || 'http://localhost:3000/api';

export interface UploadProgressCallback {
  (progress: { loaded: number; total: number; percentage: number }): void;
}

/**
 * Upload receipt image to backend
 */
export async function uploadReceipt(
  imageUri: string,
  onProgress?: UploadProgressCallback
): Promise<ReceiptUploadResponse> {
  try {
    // Create upload task with progress tracking
    const uploadTask = FileSystem.createUploadTask(
      `${API_BASE_URL}/receipts`,
      imageUri,
      {
        uploadType: FileSystem.FileSystemUploadType.MULTIPART,
        fieldName: 'receipt',
        httpMethod: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
      (progressData) => {
        if (onProgress) {
          const percentage =
            (progressData.totalBytesSent / progressData.totalBytesExpectedToSend) *
            100;
          onProgress({
            loaded: progressData.totalBytesSent,
            total: progressData.totalBytesExpectedToSend,
            percentage: Math.round(percentage),
          });
        }
      }
    );

    const result = await uploadTask.uploadAsync();

    if (!result || !result.body) {
      throw new Error('Upload failed - no response received');
    }

    const response: ReceiptUploadResponse = JSON.parse(result.body);
    return response;
  } catch (error) {
    console.error('Error uploading receipt:', error);
    throw new Error('Failed to upload receipt. Please try again.');
  }
}

/**
 * Poll for receipt processing status
 */
export async function getReceiptStatus(
  receiptId: string
): Promise<ReceiptStatusResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/receipts/${receiptId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ReceiptStatusResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching receipt status:', error);
    throw new Error('Failed to fetch receipt status');
  }
}

/**
 * Confirm and save receipt with category
 */
export async function confirmReceipt(
  receiptId: string,
  category: string,
  ocrResult: OCRResult
): Promise<Receipt> {
  try {
    const response = await fetch(`${API_BASE_URL}/receipts/${receiptId}/confirm`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        category,
        ocrResult,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Receipt = await response.json();
    return data;
  } catch (error) {
    console.error('Error confirming receipt:', error);
    throw new Error('Failed to confirm receipt');
  }
}

/**
 * Poll receipt status until processing is complete
 */
export async function pollReceiptStatus(
  receiptId: string,
  maxAttempts = 30,
  interval = 2000
): Promise<ReceiptStatusResponse> {
  let attempts = 0;

  return new Promise((resolve, reject) => {
    const pollInterval = setInterval(async () => {
      attempts++;

      try {
        const status = await getReceiptStatus(receiptId);

        if (status.status === 'completed' || status.status === 'failed') {
          clearInterval(pollInterval);
          resolve(status);
        } else if (attempts >= maxAttempts) {
          clearInterval(pollInterval);
          reject(new Error('Processing timeout - please try again'));
        }
      } catch (error) {
        clearInterval(pollInterval);
        reject(error);
      }
    }, interval);
  });
}
