export interface LineItem {
  description: string;
  quantity: number;
  price: number;
}

export interface OCRResult {
  merchant: string;
  date: string;
  total: number;
  lineItems: LineItem[];
  currency?: string;
  confidence?: number;
}

export interface Receipt {
  id: string;
  imageUri: string;
  ocrResult?: OCRResult;
  category?: string;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  error?: string;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export interface ReceiptUploadResponse {
  id: string;
  status: 'processing' | 'completed';
  ocrResult?: OCRResult;
  jobId?: string;
}

export interface ReceiptStatusResponse {
  id: string;
  status: 'processing' | 'completed' | 'failed';
  ocrResult?: OCRResult;
  error?: string;
}

export type ExpenseCategory =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'wellness'
  | 'entertainment'
  | 'utilities'
  | 'other';
