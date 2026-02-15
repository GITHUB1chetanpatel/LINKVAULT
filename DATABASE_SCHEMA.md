# Database Schema Documentation

## MongoDB Collection: Contents

### Overview
The `contents` collection stores metadata for all shared content (both text and files) in the LinkVault application.

### Schema Definition

```javascript
{
  _id: String,           // Primary key - 10-character nanoid
  type: String,          // Content type: 'text' or 'file'
  content: String,       // Text content (only for text type)
  filename: String,      // Stored filename (only for file type)
  originalname: String,  // Original filename (only for file type)
  mimetype: String,      // MIME type (only for file type)
  size: Number,          // File size in bytes (only for file type)
  expiresAt: Date,       // Expiration timestamp
  downloadCount: Number, // Number of times accessed
  createdAt: Date,       // Creation timestamp
  updatedAt: Date        // Last update timestamp
}
```

### Field Details

#### _id
- **Type**: String
- **Length**: 10 characters
- **Generation**: Nanoid
- **Purpose**: URL-friendly unique identifier for shareable links
- **Example**: "HJ_u5mI_c8"

#### type
- **Type**: String
- **Enum**: ['text', 'file']
- **Required**: Yes
- **Purpose**: Distinguishes between text and file content
- **Validation**: Must be either 'text' or 'file'

#### content
- **Type**: String
- **Required**: Only when `type` is 'text'
- **Purpose**: Stores the actual text content
- **Example**: "This is a sample text message"

#### filename
- **Type**: String
- **Required**: Only when `type` is 'file'
- **Purpose**: System-generated filename for stored file
- **Example**: "file-1771112377951-996770283"

#### originalname
- **Type**: String
- **Required**: Only when `type` is 'file'
- **Purpose**: Original filename provided by user
- **Example**: "document.pdf"

#### mimetype
- **Type**: String
- **Required**: Only when `type` is 'file'
- **Purpose**: MIME type for proper file handling
- **Example**: "application/pdf"

#### size
- **Type**: Number
- **Required**: Only when `type` is 'file'
- **Purpose**: File size in bytes
- **Example**: 1024000 (for 1MB file)

#### expiresAt
- **Type**: Date
- **Required**: Yes
- **Purpose**: Automatic expiration timestamp
- **Default**: Current time + 10 minutes (600 seconds)
- **Behavior**: Content becomes inaccessible after this time

#### downloadCount
- **Type**: Number
- **Required**: Yes
- **Default**: 0
- **Purpose**: Track number of times content was accessed
- **Increment**: Increases by 1 on each access

#### createdAt
- **Type**: Date
- **Required**: Yes
- **Default**: Current timestamp
- **Purpose**: Record creation time

#### updatedAt
- **Type**: Date
- **Required**: Yes
- **Default**: Current timestamp
- **Purpose**: Record last update time

### Conditional Fields

The schema uses conditional requirements based on the `type` field:

#### For Text Content (`type: 'text'`)
- **Required**: `content`, `expiresAt`
- **Optional**: `filename`, `originalname`, `mimetype`, `size`

#### For File Content (`type: 'file'`)
- **Required**: `filename`, `originalname`, `mimetype`, `size`, `expiresAt`
- **Optional**: `content`

### Indexes

#### Primary Index
- **Field**: `_id`
- **Type**: Unique
- **Purpose**: Fast lookups by content ID

#### Query Indexes
- **Field**: `expiresAt`
- **Type**: Non-unique
- **Purpose**: Efficient expiration queries

- **Field**: `type`
- **Type**: Non-unique
- **Purpose**: Filter by content type

### Data Validation

#### Mongoose Schema Validation
```javascript
const contentSchema = new mongoose.Schema({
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
}, {
  timestamps: true,
});
```

### Sample Documents

#### Text Content Example
```json
{
  "_id": "HJ_u5mI_c8",
  "type": "text",
  "content": "This is a test message for LinkVault text sharing!",
  "expiresAt": "2026-02-15T16:30:00.000Z",
  "downloadCount": 3,
  "createdAt": "2026-02-15T16:20:00.000Z",
  "updatedAt": "2026-02-15T16:25:00.000Z"
}
```

#### File Content Example
```json
{
  "_id": "lei1bJDKtW",
  "type": "file",
  "filename": "file-1771174254958-590329515",
  "originalname": "test.txt",
  "mimetype": "text/plain",
  "size": 13,
  "expiresAt": "2026-02-15T16:30:54.000Z",
  "downloadCount": 12,
  "createdAt": "2026-02-15T16:20:54.000Z",
  "updatedAt": "2026-02-15T16:28:15.000Z"
}
```

### Storage Considerations

#### File Storage
- **Location**: `/backend/uploads/` directory
- **Naming**: `{field}-{timestamp}-{random}` pattern
- **Cleanup**: Manual cleanup required for expired files

#### Database Storage
- **Database**: MongoDB
- **Collection**: `contents`
- **Scaling**: Suitable for moderate traffic
- **Backup**: Regular MongoDB backups recommended

### Performance Considerations

#### Query Optimization
- Use indexed fields (`_id`, `expiresAt`, `type`) for queries
- Implement pagination for large result sets
- Consider compound indexes for complex queries

#### Storage Efficiency
- Text content stored directly in database
- File metadata only in database
- Actual files stored on filesystem

### Security Considerations

#### Data Protection
- No sensitive data stored in plain text
- File access controlled through shareable links
- Automatic expiration prevents indefinite storage

#### Access Control
- Content accessible only via unique IDs
- No user authentication required (anonymous sharing)
- Rate limiting recommended for production

### Future Schema Enhancements

#### Potential Additions
```javascript
{
  password: String,           // Password protection
  maxDownloads: Number,      // Download limit
  ipAddress: String,         // Upload tracking
  userAgent: String,         // Client information
  tags: [String],           // Content categorization
  isPublic: Boolean,         // Public/private visibility
  ownerId: String,           // User account association
}
```

#### Index Improvements
- Compound index on `expiresAt` and `type`
- TTL index for automatic cleanup (if needed)
- Full-text search index for content

This schema provides a solid foundation for the LinkVault application while maintaining flexibility for future enhancements.
