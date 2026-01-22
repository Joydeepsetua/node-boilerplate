import multer from 'multer';
import { Request } from 'express';

const memoryStorage = multer.memoryStorage();

// Allowed image MIME types
const allowedImageTypes = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/svg+xml',
  'image/bmp',
  'image/tiff',
  'image/x-icon',
];

// Allowed Excel MIME types
const allowedExcelTypes = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
  'application/vnd.ms-excel', // .xls
  'application/vnd.ms-excel.sheet.macroEnabled.12', // .xlsm
];

// Combined allowed types (images + Excel)
const allowedFileTypes = [...allowedImageTypes, ...allowedExcelTypes];

/**
 * Middleware that accepts both images and Excel files
 */
const blobUploadMiddleware = multer({
  storage: memoryStorage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB limit
  },
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    // Check if file is an image or Excel file
    if (allowedFileTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (JPEG, PNG, GIF, WebP, SVG, BMP, TIFF, ICO) and Excel files (.xlsx, .xls, .xlsm) are allowed!'));
    }
  },
}).any();

/**
 * Middleware that accepts only image files
 */
const imageUploadMiddleware = multer({
  storage: memoryStorage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB limit
  },
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if (allowedImageTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  },
}).any();

/**
 * Middleware that accepts only Excel files
 */
const excelUploadMiddleware = multer({
  storage: memoryStorage,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20MB limit for Excel files
  },
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if (allowedExcelTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files (.xlsx, .xls, .xlsm) are allowed'));
    }
  },
}).any();

// Export default as combined middleware (images + Excel)
export default blobUploadMiddleware;

// Export individual middlewares for specific use cases
export { imageUploadMiddleware, excelUploadMiddleware };