import { Router } from 'express';
import { body } from 'express-validator';
import { uploadText, uploadFile, getContent } from '../controllers/contentController.js';
import upload from '../middleware/upload.js';

const router = Router();

// Upload text content
router.post(
  '/text',
  [
    body('text').trim().notEmpty().withMessage('Text content is required'),
    body('expiresIn').optional().isInt({ min: 60 }).withMessage('Expiration time must be at least 60 seconds'),
  ],
  uploadText
);

// Upload file content
router.post(
  '/file',
  upload.single('file'),
  [
    body('expiresIn').optional().isInt({ min: 60 }).withMessage('Expiration time must be at least 60 seconds'),
  ],
  uploadFile
);

// Get content by ID
router.get('/:id', getContent);

// Get content metadata by ID (for frontend)
router.get('/:id/metadata', getContent);

export default router;
