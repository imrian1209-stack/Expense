import * as ImageManipulator from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system';
import { IMAGE_CONFIG } from './constants';

export interface ProcessedImage {
  uri: string;
  width: number;
  height: number;
  size: number;
  base64?: string;
}

/**
 * Compress and resize image for upload
 */
export async function processImage(
  uri: string,
  includeBase64 = false
): Promise<ProcessedImage> {
  try {
    // Get original image info
    const info = await FileSystem.getInfoAsync(uri);
    if (!info.exists) {
      throw new Error('Image file does not exist');
    }

    // Resize and compress
    const manipulatedImage = await ImageManipulator.manipulateAsync(
      uri,
      [
        {
          resize: {
            width: IMAGE_CONFIG.maxWidth,
            height: IMAGE_CONFIG.maxHeight,
          },
        },
      ],
      {
        compress: IMAGE_CONFIG.quality,
        format: ImageManipulator.SaveFormat.JPEG,
        base64: includeBase64,
      }
    );

    // Get file size
    const processedInfo = await FileSystem.getInfoAsync(manipulatedImage.uri);
    const size = processedInfo.exists ? processedInfo.size || 0 : 0;

    return {
      uri: manipulatedImage.uri,
      width: manipulatedImage.width,
      height: manipulatedImage.height,
      size,
      base64: manipulatedImage.base64,
    };
  } catch (error) {
    console.error('Error processing image:', error);
    throw new Error('Failed to process image');
  }
}

/**
 * Convert image to base64
 */
export async function imageToBase64(uri: string): Promise<string> {
  try {
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    return base64;
  } catch (error) {
    console.error('Error converting image to base64:', error);
    throw new Error('Failed to convert image');
  }
}

/**
 * Validate image quality (check if too blurry)
 * This is a simple check - in production you'd want more sophisticated blur detection
 */
export function validateImageQuality(
  image: ProcessedImage
): { valid: boolean; message?: string } {
  // Check if image is too small (might indicate quality issues)
  if (image.width < 400 || image.height < 400) {
    return {
      valid: false,
      message: 'Image resolution is too low. Please take a clearer photo.',
    };
  }

  // Check if file size is suspiciously small (might be blank or corrupt)
  if (image.size < 10000) {
    // Less than 10KB
    return {
      valid: false,
      message: 'Image appears to be invalid. Please try again.',
    };
  }

  return { valid: true };
}
