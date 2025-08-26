import { getTokenFromHeader, verifyToken } from '../utils/jwtUtils.js';
import User from '../models/userModel.js';
import asyncHandler from 'express-async-handler';
import csrf from 'csurf';

// CSRF protection middleware
export const csrfProtection = csrf({ cookie: true });

// Security headers middleware
export const securityHeaders = (req, res, next) => {
  // HTTP Strict Transport Security
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');
  // Disable iframe embedding
  res.setHeader('X-Frame-Options', 'DENY');
  // Enable XSS filter
  res.setHeader('X-XSS-Protection', '1; mode=block');
  // Control browser features
  res.setHeader('Permissions-Policy', 'geolocation=(), camera=(), microphone=()');
  next();
};

export const protect = asyncHandler(async (req, res, next) => {
  const token = getTokenFromHeader(req);

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token');
  }

  try {
    const decoded = verifyToken(token);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      res.status(401);
      throw new Error('User not found');
    }

    next();
  } catch (error) {
    res.status(401);
    throw new Error('Not authorized, token failed');
  }
});

export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    throw new Error('Not authorized as admin');
  }
};

// Enhanced error handler with security considerations
export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};