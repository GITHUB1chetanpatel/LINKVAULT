# Data Flow Diagram - LinkVault Architecture

## High-Level Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Database      │
│   (React)       │◄──►│   (Express)     │◄──►│   (MongoDB)     │
│   Port: 5173    │    │   Port: 5000    │    │   Port: 27017   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                        ┌─────────────────┐
                        │  File System    │
                        │  (uploads/)     │
                        └─────────────────┘
```

## Upload Flow Diagram

### Text Upload Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   User      │    │  Frontend   │    │  Backend    │    │  MongoDB    │
│   Browser   │    │   React     │    │  Express    │    │ Database    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       │1. Enter text      │                   │                   │
       │──────────────────►│                   │                   │
       │                   │2. Validate input  │                   │
       │                   │──────────────────►│                   │
       │                   │                   │3. POST /api/content/text
       │                   │                   │──────────────────►│
       │                   │                   │                   │4. Save document
       │                   │                   │                   │──────────────────►
       │                   │                   │                   │5. Return success
       │                   │                   │◄──────────────────│
       │                   │6. Generate unique ID│                   │
       │                   │◄──────────────────│                   │
       │7. Display shareable│                   │                   │
       │   link             │                   │                   │
       │◄──────────────────│                   │                   │
```

### File Upload Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   User      │    │  Frontend   │    │  Backend    │    │  File System│    │  MongoDB    │
│   Browser   │    │   React     │    │  Express    │    │  (uploads/) │    │ Database    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │                   │
       │1. Select file     │                   │                   │                   │
       │──────────────────►│                   │                   │                   │
       │                   │2. Validate file   │                   │                   │
       │                   │   (size, type)   │                   │                   │
       │                   │──────────────────►│                   │                   │
       │                   │                   │3. POST /api/content/file
       │                   │                   │   (multipart)    │                   │
       │                   │                   │──────────────────►│                   │
       │                   │                   │4. Save file to    │                   │
       │                   │                   │   uploads/ dir    │                   │
       │                   │                   │──────────────────►│                   │
       │                   │                   │                   │5. File stored     │                   │
       │                   │                   │◄──────────────────│                   │
       │                   │                   │6. Save metadata   │                   │
       │                   │                   │                   │──────────────────►│
       │                   │                   │                   │7. Document saved │
       │                   │                   │◄──────────────────│                   │
       │                   │8. Generate unique ID│                   │                   │
       │                   │◄──────────────────│                   │                   │
       │9. Display shareable│                   │                   │                   │
       │   link             │                   │                   │                   │
       │◄──────────────────│                   │                   │                   │
```

## Content Access Flow

### View Content Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   User      │    │  Frontend   │    │  Backend    │    │  MongoDB    │
│   Browser   │    │   React     │    │  Express    │    │ Database    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       │1. Click shareable│                   │                   │
       │   link            │                   │                   │
       │──────────────────►│                   │                   │
       │                   │2. GET /:id        │                   │
       │                   │   (route to       │                   │
       │                   │   ViewContent)    │                   │
       │                   │                   │                   │
       │                   │3. GET /api/content/:id/metadata
       │                   │──────────────────►│                   │
       │                   │                   │4. Find document   │                   │
       │                   │                   │                   │──────────────────►│
       │                   │                   │                   │5. Return metadata │
       │                   │                   │◄──────────────────│                   │
       │                   │6. Update download │                   │
       │                   │   count           │                   │
       │                   │◄──────────────────│                   │
       │7. Display content │                   │                   │
       │   info page       │                   │                   │
       │◄──────────────────│                   │                   │
```

### Download Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   User      │    │  Frontend   │    │  Backend    │    │  File System│    │  MongoDB    │
│   Browser   │    │   React     │    │  Express    │    │  (uploads/) │    │ Database    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │                   │
       │1. Click Download  │                   │                   │                   │
       │   button          │                   │                   │                   │
       │──────────────────►│                   │                   │                   │
       │                   │2. Create download │                   │                   │
       │                   │   link            │                   │                   │
       │                   │3. GET /api/content/:id
       │                   │──────────────────►│                   │                   │
       │                   │                   │4. Find document   │                   │
       │                   │                   │                   │──────────────────►│
       │                   │                   │                   │5. Return metadata │
       │                   │                   │◄──────────────────│                   │
       │                   │6. Read file from  │                   │                   │
       │                   │   filesystem       │                   │                   │
       │                   │                   │──────────────────►│                   │
       │                   │                   │                   │7. Stream file     │
       │                   │                   │◄──────────────────│                   │
       │8. Download file   │                   │                   │                   │
       │◄──────────────────│                   │                   │                   │
```

## Component Interactions

### Frontend Components

```
┌─────────────────┐
│      App.jsx     │
│   (Router)       │
└─────────┬───────┘
          │
    ┌─────┴─────┐
    │           │
┌───▼───┐   ┌──▼────┐
│ Home  │   │ View  │
│ Page  │   │Content│
│       │   │ Page  │
└───┬───┘   └──┬────┘
    │           │
┌───▼───┐   ┌──▼────┐
│Upload │   │Display│
│Form   │   │Content│
└───────┘   └───────┘
```

### Backend Components

```
┌─────────────────┐
│     app.js      │
│   (Express)     │
└─────────┬───────┘
          │
    ┌─────┴─────┐
    │           │
┌───▼───┐   ┌──▼────┐
│Routes │   │Middle │
│       │   │ware   │
└───┬───┘   └──┬────┘
    │           │
┌───▼───────────▼───┐
│  Controllers      │
│                   │
│ contentController │
└───────┬───────────┘
        │
    ┌───▼────┐
    │ Models │
    │        │
    │Content │
    └────────┘
```

## Data Storage Architecture

### File Storage
```
/backend/uploads/
├── file-1771112377951-996770283 (PDF)
├── file-1771132176559-961962484 (Image)
├── file-1771162977701-986158841 (Document)
└── file-1771165891029-508856983 (Text)
```

### Database Storage
```
MongoDB: linkvault
└── Collection: contents
    ├── { _id: "abc123", type: "text", content: "...", expiresAt: "..." }
    ├── { _id: "def456", type: "file", filename: "...", originalname: "...", expiresAt: "..." }
    └── { _id: "ghi789", type: "file", filename: "...", originalname: "...", expiresAt: "..." }
```

## API Request/Response Flow

### Request Flow
1. **Frontend Initiation** → User action triggers API call
2. **Proxy Routing** → Vite proxy routes to backend
3. **Backend Processing** → Express handles request
4. **Validation** → Input validation and sanitization
5. **Business Logic** → Controller processes request
6. **Database Operations** → MongoDB queries
7. **File Operations** → File system access (if needed)
8. **Response Generation** → JSON response creation
9. **Frontend Update** → React component updates

### Response Flow
1. **Success Response** → `{ success: true, data: {...} }`
2. **Error Response** → `{ success: false, error: "..." }`
3. **File Response** → Binary file with headers
4. **Metadata Response** → `{ success: true, data: { metadata } }`

## Security Flow

### Input Validation
```
User Input → Frontend Validation → Backend Validation → Database
```

### File Upload Security
```
File Selection → Size Check → Type Check → Virus Scan (future) → Secure Storage
```

### Access Control
```
Shareable Link → ID Validation → Expiration Check → Content Access → Download Tracking
```

## Performance Considerations

### Caching Strategy
- **Static Files**: Frontend build assets
- **API Responses**: No caching (real-time data)
- **File Downloads**: Streamed directly

### Database Optimization
- **Indexes**: _id (primary), expiresAt, type
- **Queries**: Optimized for ID lookups
- **Connections**: Connection pooling

### File System Optimization
- **Streaming**: Large files streamed to memory
- **Cleanup**: Manual expired file removal
- **Storage**: Local filesystem (future: cloud storage)

## Error Handling Flow

### Frontend Errors
```
API Error → Error Component → User Message → Retry Option
```

### Backend Errors
```
Request Error → Validation → Error Response → Frontend Handling
```

### Database Errors
```
Connection Error → Retry Logic → Fallback Response → User Notification
```

This data flow diagram illustrates the complete architecture of the LinkVault application, showing how data moves through the system from user upload to storage and access.
