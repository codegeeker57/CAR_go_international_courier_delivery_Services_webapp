# Shipment Tracking System

## Overview
A full-stack web application for managing and tracking shipments with secure user authentication, real-time shipment status updates, and contact form functionality.

## Features
- User Authentication (Login/Register)
- Shipment Management
  - Create new shipments
  - Track shipments by ID/tracking number
  - View user-specific shipments
  - Update shipment status
- Secure Contact Form
- Rate Limiting Protection
- Input Validation & Sanitization
- CSRF Protection
- XSS Prevention

## Tech Stack
### Frontend
- React.js with Vite
- Axios for API communication
- Environment variables management

### Backend
- Node.js
- Express.js
- MongoDB (with Mongoose ODM)
- JWT Authentication
- Security Middleware:
  - Helmet
  - CORS
  - Express Rate Limit
  - XSS-Clean
  - Express Validator

## Project Structure
```
project/
├── backend/
│   ├── config/         # Database and environment configuration
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Custom middleware
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   ├── utils/          # Utility functions
│   └── server.js       # Main server file
├── src/
│   ├── components/     # React components
│   ├── config/         # Frontend configuration
│   ├── context/        # React context
│   ├── pages/          # Page components
│   ├── services/       # API services
│   └── main.jsx        # Entry point
└── public/            # Static files
```

## Setup Instructions

1. Clone the repository

2. Install dependencies:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ..
npm install
```

3. Environment Setup:

Backend (.env):
```
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=24h
FRONTEND_URL=http://localhost:5173
CSRF_SECRET=your_csrf_secret
COOKIE_SECRET=your_cookie_secret
```

Frontend (src/.env):
```
VITE_API_URL=http://localhost:5000
```

4. Start the application:
```bash
# Start backend server
cd backend
npm start

# Start frontend development server
cd ..
npm run dev
```

## API Endpoints

### Authentication
- POST /api/auth/register - User registration
- POST /api/auth/login - User login
- POST /api/auth/logout - User logout

### Shipments
- POST /api/shipments - Create new shipment
- GET /api/shipments - Get all shipments
- GET /api/shipments/user - Get user shipments
- GET /api/shipments/:id - Get shipment by ID
- PUT /api/shipments/:id - Update shipment status

### Contact
- POST /api/contact - Submit contact form

## Database Setup

### MongoDB Configuration
1. Install MongoDB locally or create a MongoDB Atlas account
2. Create a new database for the project
3. Configure connection string in backend `.env` file:
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

### Database Schema

#### User Schema
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

#### Shipment Schema
```javascript
{
  trackingNumber: String,
  userId: ObjectId,
  status: String,
  origin: String,
  destination: String,
  estimatedDelivery: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### Contact Form Schema
```javascript
{
  name: String,
  email: String,
  subject: String,
  message: String,
  createdAt: Date
}
```

## Security Features
- JWT-based authentication
- Password hashing
- Rate limiting for API endpoints
- Input validation and sanitization
- CSRF protection
- XSS prevention
- Secure HTTP headers
- MongoDB injection prevention
- Cookie security

## Contributing
Please read CONTRIBUTING.md for details on our code of conduct and the process for submitting pull requests.

## License
This project is licensed under the MIT License - see the LICENSE file for details.