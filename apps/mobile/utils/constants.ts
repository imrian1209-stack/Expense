// Pastel color palette
export const COLORS = {
  // Primary pastel colors
  pastelBlue: '#A8D8EA',
  pastelPink: '#FFB6D9',
  pastelGreen: '#C7EFCF',
  pastelYellow: '#FFF4A3',
  pastelPurple: '#D4B5F7',
  pastelOrange: '#FFD6A5',

  // Neutral colors
  white: '#FFFFFF',
  black: '#333333',
  gray: '#666666',
  lightGray: '#E0E0E0',
  background: '#F5F7FA',

  // Category colors
  food: '#FFB6D9',
  transport: '#A8D8EA',
  shopping: '#FFD6A5',
  wellness: '#D4B5F7',
  entertainment: '#FFF4A3',
  utilities: '#C7EFCF',
  other: '#E0E0E0',

  // Status colors
  success: '#C7EFCF',
  error: '#FFB6B6',
  warning: '#FFE4B5',

  // UI colors
  primary: '#A8D8EA',
  secondary: '#FFB6D9',
  accent: '#D4B5F7',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
};

export const FONT_WEIGHTS = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// Image processing constants
export const IMAGE_CONFIG = {
  maxWidth: 1920,
  maxHeight: 1920,
  quality: 0.8,
  format: 'jpeg' as const,
};

// API polling configuration
export const POLLING_CONFIG = {
  interval: 2000, // 2 seconds
  maxAttempts: 30, // 60 seconds max
};
