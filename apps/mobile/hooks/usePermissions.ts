import { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Camera } from 'expo-camera';

export interface PermissionStatus {
  camera: boolean;
  mediaLibrary: boolean;
  loading: boolean;
}

export function usePermissions() {
  const [permissions, setPermissions] = useState<PermissionStatus>({
    camera: false,
    mediaLibrary: false,
    loading: true,
  });

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    try {
      const [cameraStatus, mediaLibraryStatus] = await Promise.all([
        Camera.getCameraPermissionsAsync(),
        ImagePicker.getMediaLibraryPermissionsAsync(),
      ]);

      setPermissions({
        camera: cameraStatus.granted,
        mediaLibrary: mediaLibraryStatus.granted,
        loading: false,
      });
    } catch (error) {
      console.error('Error checking permissions:', error);
      setPermissions((prev) => ({ ...prev, loading: false }));
    }
  };

  const requestCameraPermission = async (): Promise<boolean> => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      const granted = status === 'granted';
      setPermissions((prev) => ({ ...prev, camera: granted }));
      return granted;
    } catch (error) {
      console.error('Error requesting camera permission:', error);
      return false;
    }
  };

  const requestMediaLibraryPermission = async (): Promise<boolean> => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      const granted = status === 'granted';
      setPermissions((prev) => ({ ...prev, mediaLibrary: granted }));
      return granted;
    } catch (error) {
      console.error('Error requesting media library permission:', error);
      return false;
    }
  };

  return {
    permissions,
    requestCameraPermission,
    requestMediaLibraryPermission,
    checkPermissions,
  };
}
