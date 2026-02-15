import { validationResult } from 'express-validator';
import Content from '../models/Content.js';
import fs from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const UPLOAD_DIR = join(process.cwd(), 'uploads');

// Helper function to calculate expiration date
const getExpirationDate = (expiresIn = 600) => {
  return new Date(Date.now() + expiresIn * 1000);
};

// Upload text content
export const uploadText = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { text, expiresIn } = req.body;

    // Create new content
    const content = new Content({
      type: 'text',
      content: text,
      expiresAt: getExpirationDate(expiresIn),
    });

    await content.save();

    // Return the shareable URL
    const shareableUrl = `${req.protocol}://${req.get('host')}/api/content/${content._id}`;
    
    res.status(201).json({
      success: true,
      data: {
        id: content._id,
        url: shareableUrl,
        expiresAt: content.expiresAt,
      },
    });
  } catch (error) {
    console.error('Error uploading text:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

// Upload file content
export const uploadFile = async (req, res) => {
  try {
    console.log('File upload request received');
    console.log('File:', req.file);
    
    if (!req.file) {
      console.log('No file in request');
      return res.status(400).json({
        success: false,
        error: 'No file uploaded',
      });
    }

    const { originalname, mimetype, filename, size } = req.file;
    const expiresIn = req.body.expiresIn ? parseInt(req.body.expiresIn) : 600;

    console.log('Processing file:', originalname, 'Size:', size);

    // Create new content
    const content = new Content({
      type: 'file',
      filename: filename,
      originalname: originalname,
      mimetype: mimetype,
      size: size,
      expiresAt: getExpirationDate(expiresIn),
    });

    await content.save();
    console.log('Content saved to MongoDB with ID:', content._id);

    // Return the shareable URL
    const shareableUrl = `${req.protocol}://${req.get('host')}/api/content/${content._id}`;
    
    res.status(201).json({
      success: true,
      data: {
        id: content._id,
        url: shareableUrl,
        filename: originalname,
        expiresAt: content.expiresAt,
      },
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    
    // Clean up the uploaded file if there was an error
    if (req.file) {
      const filePath = join(UPLOAD_DIR, req.file.filename);
      fs.unlink(filePath, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

// Get content by ID
export const getContent = async (req, res) => {
  try {
    const { id } = req.params;
    const isMetadataRequest = req.path.endsWith('/metadata');

    // Find the content
    const content = await Content.findById(id);
    
    if (!content) {
      return res.status(404).json({
        success: false,
        error: 'Content not found or expired',
      });
    }

    // Update download count
    content.downloadCount += 1;
    await content.save();

    if (isMetadataRequest) {
      // Return metadata for frontend
      return res.status(200).json({
        success: true,
        data: {
          type: content.type,
          content: content.content,
          filename: content.filename,
          originalname: content.originalname,
          mimetype: content.mimetype,
          size: content.size,
          expiresAt: content.expiresAt,
          downloadCount: content.downloadCount,
        },
      });
    }

    if (content.type === 'text') {
      // Return text content
      return res.status(200).json({
        success: true,
        data: {
          type: 'text',
          content: content.content,
          expiresAt: content.expiresAt,
          downloadCount: content.downloadCount,
        },
      });
    } else {
      // Handle file download
      const filePath = join(UPLOAD_DIR, content.filename);
      
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({
          success: false,
          error: 'File not found',
        });
      }

      // Set appropriate headers for file download
      res.set({
        'Content-Type': content.mimetype,
        'Content-Disposition': `attachment; filename="${content.originalname}"`,
        'Content-Length': content.size,
      });

      // Stream the file
      const fileStream = fs.createReadStream(filePath);
      fileStream.pipe(res);
    }
  } catch (error) {
    console.error('Error retrieving content:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};
