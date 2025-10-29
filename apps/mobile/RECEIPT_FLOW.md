# Receipt Flow Documentation

## Overview
The receipt flow allows users to scan or upload receipt images, process them with OCR, review extracted information, and save categorized expenses.

## User Flow

1. **Scan/Upload Receipt**
   - User taps "Scan Receipt" button from home screen
   - Chooses to capture photo with camera or select from gallery
   - App requests necessary permissions (camera/gallery access)

2. **Image Processing**
   - Image is compressed and resized client-side for optimal upload
   - Quality validation checks for blurry or invalid images
   - Progress indicator shows upload percentage

3. **OCR Processing**
   - Image is uploaded to backend `/api/receipts` endpoint
   - Server processes image asynchronously
   - Mobile app polls for status updates (2-second intervals, max 60 seconds)
   - Loading skeleton displayed during processing

4. **Review & Confirm**
   - OCR results displayed in editable card
   - User can modify merchant, date, total, and line items
   - Select expense category (Food, Transport, Shopping, etc.)
   - Confidence score shown if available

5. **Save Expense**
   - User confirms expense
   - Data posted to `/api/receipts/:id/confirm` with category
   - Success message displayed
   - User returned to home screen
   - Dashboard/chat data refreshes to show new expense

## Error Handling

### Permission Denied
- Shows alert explaining why permission is needed
- Prompts user to enable in device settings

### Blurry/Invalid Image
- Quality validation before upload
- Actionable error message: "Image resolution too low. Please take a clearer photo."
- Retry option available

### Upload Failure
- Network error handling with retry capability
- Clear error message: "Failed to upload receipt. Please try again."

### Processing Timeout
- Max 60-second wait for OCR processing
- Timeout message: "Processing timeout - please try again"
- Option to retry with same image

### OCR Failure
- Server returns error status
- Fallback option to manual entry (future enhancement)

## Components

### ReceiptScreen (`app/receipt/index.tsx`)
- Main screen for receipt flow
- Orchestrates entire workflow
- Handles state management and navigation

### OCRResultCard
- Displays extracted information
- Allows editing of fields
- Category selection interface

### Button, Card, ProgressBar
- Reusable UI components
- Consistent styling with pastel colors
- Loading and disabled states

### LoadingSkeleton
- Animated loading placeholder
- Used during OCR processing

### ErrorMessage
- User-friendly error display
- Retry and cancel actions

## Hooks

### usePermissions
- Manages camera and gallery permissions
- Checks and requests permissions
- Returns permission status

### useReceiptUpload
- Handles entire upload workflow
- Image processing and validation
- API communication and polling
- State management for upload/processing

## Services

### receiptService
- API communication layer
- Upload with progress tracking
- Status polling
- Receipt confirmation

### imageProcessing
- Client-side image compression
- Quality validation
- Base64 conversion

## API Endpoints

### POST /api/receipts
- Upload receipt image
- Returns receipt ID and processing status
- Multipart form data with 'receipt' field

### GET /api/receipts/:id
- Poll for processing status
- Returns status and OCR results when complete

### POST /api/receipts/:id/confirm
- Save confirmed expense with category
- Body: `{ category, ocrResult }`

## Testing

### Unit Tests
- Component rendering tests
- Hook behavior tests
- Permission flow mocking

### Integration Tests
- Mock API responses
- Test full upload workflow
- Error scenario testing

## Styling

### Color Palette
- Primary: Pastel Blue (#A8D8EA)
- Secondary: Pastel Pink (#FFB6D9)
- Categories: Different pastel colors per category
- Background: Light gray (#F5F7FA)

### Layout
- Rounded cards (16px border radius)
- Consistent spacing (16px, 24px, 32px)
- Shadow for depth
- Large touch targets for buttons

## Future Enhancements

- Offline support with queue
- Batch receipt upload
- Receipt history view
- Manual entry fallback
- Advanced blur detection
- Support for PDF receipts
- Multi-language OCR support
