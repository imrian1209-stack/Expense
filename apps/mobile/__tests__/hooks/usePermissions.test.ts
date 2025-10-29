import { renderHook, act } from '@testing-library/react-hooks';
import { usePermissions } from '../../hooks/usePermissions';

// Mock the expo modules
jest.mock('expo-image-picker', () => ({
  getMediaLibraryPermissionsAsync: jest.fn().mockResolvedValue({ granted: false }),
  requestMediaLibraryPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
}));

jest.mock('expo-camera', () => ({
  Camera: {
    getCameraPermissionsAsync: jest.fn().mockResolvedValue({ granted: false }),
    requestCameraPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  },
}));

describe('usePermissions Hook', () => {
  it('should initialize with loading state', () => {
    const { result } = renderHook(() => usePermissions());
    
    expect(result.current.permissions.loading).toBe(true);
  });

  it('should request camera permission', async () => {
    const { result } = renderHook(() => usePermissions());
    
    let granted = false;
    await act(async () => {
      granted = await result.current.requestCameraPermission();
    });
    
    expect(granted).toBe(true);
  });

  it('should request media library permission', async () => {
    const { result } = renderHook(() => usePermissions());
    
    let granted = false;
    await act(async () => {
      granted = await result.current.requestMediaLibraryPermission();
    });
    
    expect(granted).toBe(true);
  });
});
