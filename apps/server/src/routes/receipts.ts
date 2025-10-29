import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';

const router = Router();

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG and PNG are allowed.'));
    }
  },
});

// Mock OCR results for testing
const mockOCRResult = {
  merchant: 'Fresh Mart Grocery',
  date: new Date().toISOString().split('T')[0],
  total: 32.5,
  currency: 'USD',
  confidence: 0.92,
  lineItems: [
    { description: 'Organic Apples', quantity: 2, price: 5.99 },
    { description: 'Whole Milk', quantity: 1, price: 4.49 },
    { description: 'Bread', quantity: 1, price: 3.29 },
    { description: 'Eggs (Dozen)', quantity: 1, price: 6.99 },
    { description: 'Coffee Beans', quantity: 1, price: 11.74 },
  ],
};

// Store receipts in memory (in production, use a database)
const receipts = new Map();

/**
 * POST /api/receipts
 * Upload receipt image
 */
router.post('/', upload.single('receipt'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const receiptId = `receipt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Simulate async OCR processing
    const receipt = {
      id: receiptId,
      filename: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      status: 'processing',
      createdAt: new Date().toISOString(),
    };

    receipts.set(receiptId, receipt);

    // Simulate OCR processing delay
    setTimeout(() => {
      const existingReceipt = receipts.get(receiptId);
      if (existingReceipt) {
        receipts.set(receiptId, {
          ...existingReceipt,
          status: 'completed',
          ocrResult: mockOCRResult,
        });
      }
    }, 3000); // 3 second delay

    return res.status(201).json({
      id: receiptId,
      status: 'processing',
      message: 'Receipt uploaded successfully. Processing in progress.',
    });
  } catch (error) {
    console.error('Error uploading receipt:', error);
    return res.status(500).json({ error: 'Failed to upload receipt' });
  }
});

/**
 * GET /api/receipts/:id
 * Get receipt status and OCR results
 */
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const receipt = receipts.get(id);

    if (!receipt) {
      return res.status(404).json({ error: 'Receipt not found' });
    }

    return res.json({
      id: receipt.id,
      status: receipt.status,
      ocrResult: receipt.ocrResult,
    });
  } catch (error) {
    console.error('Error fetching receipt:', error);
    return res.status(500).json({ error: 'Failed to fetch receipt' });
  }
});

/**
 * POST /api/receipts/:id/confirm
 * Confirm and save receipt with category
 */
router.post('/:id/confirm', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { category, ocrResult } = req.body;

    const receipt = receipts.get(id);

    if (!receipt) {
      return res.status(404).json({ error: 'Receipt not found' });
    }

    if (!category || !ocrResult) {
      return res.status(400).json({ error: 'Category and OCR result are required' });
    }

    const confirmedReceipt = {
      ...receipt,
      category,
      ocrResult,
      confirmedAt: new Date().toISOString(),
    };

    receipts.set(id, confirmedReceipt);

    return res.json({
      id: confirmedReceipt.id,
      status: 'confirmed',
      category: confirmedReceipt.category,
      ocrResult: confirmedReceipt.ocrResult,
      message: 'Receipt confirmed and saved successfully',
    });
  } catch (error) {
    console.error('Error confirming receipt:', error);
    return res.status(500).json({ error: 'Failed to confirm receipt' });
  }
});

/**
 * GET /api/receipts
 * Get all receipts
 */
router.get('/', (_req: Request, res: Response) => {
  try {
    const allReceipts = Array.from(receipts.values());
    return res.json({ receipts: allReceipts, total: allReceipts.length });
  } catch (error) {
    console.error('Error fetching receipts:', error);
    return res.status(500).json({ error: 'Failed to fetch receipts' });
  }
});

export default router;
