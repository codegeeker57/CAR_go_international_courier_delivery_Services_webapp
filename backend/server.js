import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import mongoSanitize from 'express-mongo-sanitize';
import { errorHandler, securityHeaders, csrfProtection } from './middleware/authMiddleware.js';
import { authLimiter } from './controllers/authController.js';
import authRoutes from './routes/authRoutes.js';
import shipmentRoutes from './routes/shipmentRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import { shipmentCreateLimiter } from './controllers/shipmentController.js';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
// Security Middleware
app.use(helmet()); // Set security headers
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(cookieParser()); // Required for CSRF
app.use(express.json({ limit: '10kb' })); // Limit JSON payload size
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(mongoSanitize()); // Prevent NoSQL injection
app.use(securityHeaders); // Custom security headers

// Apply CSRF protection to all routes except /api/auth
app.use((req, res, next) => {
  if (!req.path.startsWith('/api/auth')) {
    csrfProtection(req, res, next);
  } else {
    next();
  }
});

// Apply rate limiting to auth routes
app.use('/api/auth', authLimiter);

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('MongoDB connection error:', error));

// Routes with security middleware
app.use('/api/auth', authRoutes);
app.use('/api/shipments', shipmentCreateLimiter, shipmentRoutes);
app.use('/api/contact', contactRoutes);

// Basic route
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to CAR-go API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      shipments: '/api/shipments'
    }
  });
});

// Error handling middleware
app.use(errorHandler);

// Handle 404 routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});