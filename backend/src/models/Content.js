import mongoose from 'mongoose';
import { nanoid } from 'nanoid';

const contentSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => nanoid(10),
    },
    type: {
      type: String,
      enum: ['text', 'file'],
      required: true,
    },
    content: {
      type: String,
      required: function() {
        return this.type === 'text';
      },
    },
    filename: {
      type: String,
      required: function() {
        return this.type === 'file';
      },
    },
    originalname: {
      type: String,
      required: function() {
        return this.type === 'file';
      },
    },
    mimetype: {
      type: String,
      required: function() {
        return this.type === 'file';
      },
    },
    size: {
      type: Number,
      required: function() {
        return this.type === 'file';
      },
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    downloadCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Content = mongoose.model('Content', contentSchema);

export default Content;
