import { validateImageQuality } from '../../utils/imageProcessing';

describe('Image Processing Utils', () => {
  describe('validateImageQuality', () => {
    it('should pass validation for good quality image', () => {
      const image = {
        uri: 'file://test.jpg',
        width: 1920,
        height: 1080,
        size: 500000, // 500KB
      };

      const result = validateImageQuality(image);
      expect(result.valid).toBe(true);
      expect(result.message).toBeUndefined();
    });

    it('should fail validation for low resolution image', () => {
      const image = {
        uri: 'file://test.jpg',
        width: 300,
        height: 200,
        size: 50000,
      };

      const result = validateImageQuality(image);
      expect(result.valid).toBe(false);
      expect(result.message).toContain('resolution is too low');
    });

    it('should fail validation for suspiciously small file', () => {
      const image = {
        uri: 'file://test.jpg',
        width: 1920,
        height: 1080,
        size: 5000, // 5KB - suspiciously small
      };

      const result = validateImageQuality(image);
      expect(result.valid).toBe(false);
      expect(result.message).toContain('invalid');
    });

    it('should pass validation for minimum acceptable dimensions', () => {
      const image = {
        uri: 'file://test.jpg',
        width: 400,
        height: 400,
        size: 100000,
      };

      const result = validateImageQuality(image);
      expect(result.valid).toBe(true);
    });
  });
});
