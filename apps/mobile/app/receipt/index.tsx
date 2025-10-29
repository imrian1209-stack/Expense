import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { ProgressBar } from '../../components/ProgressBar';
import { OCRLoadingSkeleton } from '../../components/LoadingSkeleton';
import { OCRResultCard } from '../../components/OCRResultCard';
import { ErrorMessage } from '../../components/ErrorMessage';
import { usePermissions } from '../../hooks/usePermissions';
import { useReceiptUpload } from '../../hooks/useReceiptUpload';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
} from '../../utils/constants';

export default function ReceiptScreen() {
  const router = useRouter();
  const { permissions, requestCameraPermission, requestMediaLibraryPermission } =
    usePermissions();
  const {
    state,
    capturePhoto,
    pickFromGallery,
    confirmReceiptWithCategory,
    retryUpload,
    resetState,
  } = useReceiptUpload();

  const handleScanReceipt = async () => {
    if (!permissions.camera) {
      const granted = await requestCameraPermission();
      if (!granted) {
        Alert.alert(
          'Camera Permission Required',
          'Please enable camera access in your device settings to scan receipts.',
          [{ text: 'OK' }]
        );
        return;
      }
    }
    capturePhoto();
  };

  const handlePickFromGallery = async () => {
    if (!permissions.mediaLibrary) {
      const granted = await requestMediaLibraryPermission();
      if (!granted) {
        Alert.alert(
          'Gallery Permission Required',
          'Please enable gallery access in your device settings to select photos.',
          [{ text: 'OK' }]
        );
        return;
      }
    }
    pickFromGallery();
  };

  const handleConfirm = async (category: string, ocrResult: any) => {
    try {
      if (!state.receipt) return;

      await confirmReceiptWithCategory(state.receipt.id, category as any, ocrResult);

      Alert.alert(
        'Success!',
        'Your expense has been saved successfully.',
        [
          {
            text: 'OK',
            onPress: () => {
              resetState();
              router.back();
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Error',
        'Failed to save expense. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel Receipt',
      'Are you sure you want to cancel? Your scanned receipt will be lost.',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => {
            resetState();
            router.back();
          },
        },
      ]
    );
  };

  const renderContent = () => {
    // Error state
    if (state.error) {
      return (
        <ErrorMessage
          title="Something went wrong"
          message={state.error}
          onRetry={retryUpload}
          onCancel={() => {
            resetState();
            router.back();
          }}
        />
      );
    }

    // OCR Result confirmation
    if (state.receipt?.ocrResult) {
      return (
        <OCRResultCard
          imageUri={state.receipt.imageUri}
          ocrResult={state.receipt.ocrResult}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          loading={state.loading}
        />
      );
    }

    // Upload/Processing state
    if (state.uploading || state.processing) {
      return (
        <Card style={styles.card}>
          <Text style={styles.loadingTitle}>
            {state.uploading ? 'Uploading Receipt...' : 'Processing Receipt...'}
          </Text>
          <Text style={styles.loadingSubtitle}>
            {state.uploading
              ? 'Please wait while we upload your receipt'
              : 'Our AI is extracting information from your receipt'}
          </Text>

          {state.uploading && state.progress > 0 && (
            <ProgressBar
              progress={state.progress}
              label="Upload Progress"
            />
          )}

          {state.processing && <OCRLoadingSkeleton />}
        </Card>
      );
    }

    // Initial state - scan options
    return (
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.card}>
          <Text style={styles.emoji}>📸</Text>
          <Text style={styles.title}>Scan Receipt</Text>
          <Text style={styles.subtitle}>
            Capture a photo of your receipt or select one from your gallery. Our
            AI will automatically extract the details for you.
          </Text>

          <View style={styles.buttonContainer}>
            <Button
              title="Scan Receipt"
              onPress={handleScanReceipt}
              variant="primary"
              size="large"
              icon={<Text style={styles.buttonEmoji}>📷</Text>}
            />

            <Button
              title="Choose from Gallery"
              onPress={handlePickFromGallery}
              variant="secondary"
              size="large"
              icon={<Text style={styles.buttonEmoji}>🖼️</Text>}
            />
          </View>
        </Card>

        <Card style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>Tips for best results</Text>
          <View style={styles.tip}>
            <Text style={styles.tipEmoji}>✓</Text>
            <Text style={styles.tipText}>
              Ensure the receipt is well-lit and clearly visible
            </Text>
          </View>
          <View style={styles.tip}>
            <Text style={styles.tipEmoji}>✓</Text>
            <Text style={styles.tipText}>
              Keep the camera steady and avoid shadows
            </Text>
          </View>
          <View style={styles.tip}>
            <Text style={styles.tipEmoji}>✓</Text>
            <Text style={styles.tipText}>
              Make sure all text on the receipt is in focus
            </Text>
          </View>
        </Card>
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.content}>{renderContent()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
  },
  card: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  emoji: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: SPACING.md,
  },
  buttonEmoji: {
    fontSize: FONT_SIZES.lg,
  },
  tipsCard: {
    marginBottom: SPACING.md,
  },
  tipsTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.black,
    marginBottom: SPACING.md,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  tipEmoji: {
    fontSize: FONT_SIZES.md,
    color: COLORS.pastelGreen,
    marginRight: SPACING.sm,
    fontWeight: FONT_WEIGHTS.bold,
  },
  tipText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    lineHeight: 20,
  },
  loadingTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.black,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  loadingSubtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
});
