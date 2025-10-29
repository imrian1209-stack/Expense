import { pollReceiptStatus } from '../../services/receiptService';

// Mock fetch
global.fetch = jest.fn();

describe('Receipt Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('pollReceiptStatus', () => {
    it('should resolve when status is completed', async () => {
      const mockResponse = {
        id: 'receipt_123',
        status: 'completed',
        ocrResult: {
          merchant: 'Test Store',
          date: '2024-01-01',
          total: 50.0,
          lineItems: [],
        },
      };

      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await pollReceiptStatus('receipt_123', 5, 100);
      expect(result).toEqual(mockResponse);
      expect(global.fetch).toHaveBeenCalled();
    });

    it('should reject on timeout', async () => {
      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({
          id: 'receipt_123',
          status: 'processing',
        }),
      });

      await expect(pollReceiptStatus('receipt_123', 2, 100)).rejects.toThrow(
        'timeout'
      );
    }, 10000);

    it('should resolve when status is failed', async () => {
      const mockResponse = {
        id: 'receipt_123',
        status: 'failed',
        error: 'OCR processing failed',
      };

      (global.fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await pollReceiptStatus('receipt_123', 5, 100);
      expect(result).toEqual(mockResponse);
    });
  });
});
