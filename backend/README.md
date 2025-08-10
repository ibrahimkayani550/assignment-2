# BookVault Backend with Fallback System

This backend provides a robust fallback system that automatically switches between MongoDB Atlas and local JSON file storage.

## Features

- **MongoDB Atlas Integration**: Primary database for production use
- **Local JSON Fallback**: Automatic fallback when MongoDB is unavailable
- **Seamless Switching**: Transparent fallback without user intervention
- **Data Persistence**: All CRUD operations work with both data sources

## Setup

### Option 1: MongoDB Atlas (Recommended for Production)

1. Create a `.env` file in the backend directory:
```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookstore?retryWrites=true&w=majority
PORT=5000
```

2. Start the server:
```bash
npm start
```

### Option 2: Local JSON Fallback (Development/Offline)

1. Simply start the server without setting `MONGODB_URI`:
```bash
npm start
```

The server will automatically detect the missing MongoDB connection and use the local JSON file at `data/books.json`.

## Fallback Behavior

- **MongoDB Available**: All operations use MongoDB Atlas
- **MongoDB Unavailable**: Automatic fallback to `data/books.json`
- **Connection Recovery**: If MongoDB becomes available again, operations automatically switch back
- **Data Consistency**: Both sources maintain the same data structure

## API Endpoints

- `GET /api/items` - Get all books
- `GET /api/items/:id` - Get book by ID
- `POST /api/items` - Create new book
- `PUT /api/items/:id` - Update book
- `DELETE /api/items/:id` - Delete book
- `GET /api/items/status` - Check connection status

## Response Format

All API responses include a `source` field indicating the data source:
```json
{
  "success": true,
  "data": [...],
  "source": "mongodb" // or "json"
}
```

## Data Structure

Books are stored with the following structure:
```json
{
  "_id": "unique_id",
  "title": "Book Title",
  "author": "Author Name",
  "description": "Book description",
  "price": 19.99,
  "category": "Fiction",
  "publishedDate": "2024-01-01T00:00:00.000Z",
  "inStock": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## Benefits

1. **High Availability**: App works even when MongoDB is down
2. **Offline Capability**: Perfect for development and testing
3. **Cost Effective**: No database costs during development
4. **Easy Migration**: Seamless transition between data sources
5. **Development Friendly**: No need to set up MongoDB for basic development

## Troubleshooting

### MongoDB Connection Issues
- Check internet connection
- Verify MongoDB Atlas credentials
- Ensure IP is whitelisted in MongoDB Atlas
- Check `.env` file configuration

### JSON Fallback Issues
- Verify `data/books.json` exists and is readable
- Check file permissions
- Ensure JSON format is valid

## Development Workflow

1. **Local Development**: Use JSON fallback (no setup required)
2. **Testing**: Use JSON fallback for consistent test data
3. **Production**: Use MongoDB Atlas for scalability
4. **Hybrid**: Switch between sources as needed

The system automatically handles all the complexity, so you can focus on building features rather than managing data sources.
