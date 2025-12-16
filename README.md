# Payment Processing Microservice

A Node.js microservice that simulates payment processing with RESTful API for creating, retrieving, and updating payment statuses.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=3000
```

3. Run the service:
```bash
npm run dev
```

## API Documentation

Interactive Swagger docs: `http://localhost:3000/api-docs`

## API Endpoints

**Base URL:** `http://localhost:3000/api/v1`

### Create Payment
```
POST /payments
```
```json
{
  "userId": "user123",
  "amount": 100.50,
  "narration": "Payment for order #123"
}
```

### Get Payment
```
GET /payments/:id
```

### Update Payment Status
```
PATCH /payments/:id
```
```json
{
  "status": "processing"
}
```

## Status Flow

- `pending` → `processing` → `completed` / `failed`

## Testing

```bash
npm test
```

## Features

- Async payment processing (3s delay, 70% success rate)
- UUID-based IDs
- Status transition validation
- In-memory storage
- Request validation (Joi)
- Error handling
- Logging (Winston)
- Security (Helmet, CORS)
