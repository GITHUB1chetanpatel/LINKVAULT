# LinkVault - Secure File & Text Sharing Platform

A full-stack web application that allows users to securely share files and text content through temporary, shareable links.

## Features

- **File Upload**: Upload any file type (up to 10MB)
- **Text Sharing**: Share text content securely
- **Shareable Links**: Generate unique links for content access
- **Temporary Storage**: Content expires after specified time
- **Download Tracking**: Monitor download counts
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Multer** for file uploads
- **Nanoid** for unique ID generation
- **Express Validator** for input validation

### Frontend
- **React** with Vite
- **React Router** for navigation
- **Axios** for API calls
- **React Hook Form** for form handling
- **Tailwind CSS** for styling

## Project Structure

```
LinkVault/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # Database configuration
│   │   ├── controllers/
│   │   │   └── contentController.js # Content CRUD operations
│   │   ├── middleware/
│   │   │   └── upload.js          # File upload middleware
│   │   ├── models/
│   │   │   └── Content.js         # MongoDB schema
│   │   ├── routes/
│   │   │   └── contentRoutes.js   # API routes
│   │   └── app.js                  # Express app setup
│   ├── uploads/                    # File storage directory
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Upload interface
│   │   │   └── ViewContent.jsx    # Content viewing
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LinkVault
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Create .env file in backend directory**
   ```env
   MONGO_URI=mongodb://localhost:27017/linkvault
   PORT=5000
   NODE_ENV=development
   ```

4. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start MongoDB** (if using local instance)
   ```bash
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on http://localhost:5000

3. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on http://localhost:5173

## API Overview

### Endpoints

#### Upload Text Content
- **POST** `/api/content/text`
- **Body**: `{ "text": "your text", "expiresIn": 600 }`
- **Response**: `{ "success": true, "data": { "id": "abc123", "url": "http://localhost:5000/api/content/abc123" } }`

#### Upload File Content
- **POST** `/api/content/file`
- **Body**: `multipart/form-data` with `file` and optional `expiresIn`
- **Response**: `{ "success": true, "data": { "id": "xyz789", "url": "http://localhost:5000/api/content/xyz789" } }`

#### Get Content Metadata
- **GET** `/api/content/:id/metadata`
- **Response**: `{ "success": true, "data": { "type": "file", "filename": "...", "originalname": "...", "size": 1024, "expiresAt": "2026-02-15T16:30:00.000Z", "downloadCount": 0 } }`

#### Download/View Content
- **GET** `/api/content/:id`
- **Response**: File download or JSON for text content

### Response Format

All API responses follow this structure:
```json
{
  "success": true|false,
  "data": {...}|null,
  "error": "Error message"|null
}
```

## Database Schema

### Content Collection

```javascript
{
  _id: String (10-character nanoid),
  type: String ('text' | 'file'),
  content: String (only for text type),
  filename: String (only for file type),
  originalname: String (only for file type),
  mimetype: String (only for file type),
  size: Number (only for file type),
  expiresAt: Date,
  downloadCount: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

## Design Decisions

### Architecture
- **Separation of Concerns**: Clear separation between frontend and backend
- **RESTful API**: Standard HTTP methods and status codes
- **File Storage**: Local filesystem with MongoDB metadata
- **Unique IDs**: Nanoid for URL-friendly, collision-resistant IDs

### Security
- **File Type Validation**: Accept all file types but validate file size
- **Input Validation**: Express-validator for API inputs
- **CORS Configuration**: Restricted to specific origins
- **Temporary Storage**: Content expires to prevent indefinite storage

### Performance
- **Streaming**: File downloads use streams for memory efficiency
- **Metadata Endpoint**: Separate endpoint for content metadata
- **Proxy Configuration**: Frontend uses Vite proxy for API calls

## Assumptions and Limitations

### Assumptions
- Users have reliable internet connection
- MongoDB is available and accessible
- File system storage is sufficient for expected load
- Users understand content is temporary and will expire

### Limitations
- **Storage**: Limited to local filesystem storage
- **Scalability**: Not designed for high-traffic production use
- **Security**: No user authentication or authorization
- **File Size**: Maximum 10MB per file
- **Persistence**: Content expires automatically (no permanent storage)
- **Concurrent Users**: No rate limiting or user management
- **File Preview**: No preview functionality for images or documents

## Data Flow

1. **User Upload** → Frontend captures file/text
2. **Frontend Validation** → Client-side checks
3. **API Request** → POST to backend with content
4. **Backend Validation** → Server-side validation
5. **File Storage** → Save to uploads directory (for files)
6. **Database Storage** → Save metadata to MongoDB
7. **Response** → Return shareable link with unique ID
8. **Access** → Users access content via shareable link
9. **Metadata Fetch** → Frontend gets content details
10. **Download/View** → File download or text display
11. **Tracking** → Update download count

## Future Enhancements

- User authentication and accounts
- Cloud storage integration (AWS S3, Google Cloud)
- File preview functionality
- Password protection for links
- Custom expiration times
- Download limits
- Analytics dashboard
- QR code generation for links
- Email notifications for downloads

## License

This project is developed for educational purposes.
