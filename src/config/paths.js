// API Base URL - dynamically set based on environment
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Authentication endpoints
export const AUTH_PATHS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  PROFILE: '/auth/profile',
  UPDATE_PROFILE: '/auth/profile/update'
};

// Shipment endpoints
export const SHIPMENT_PATHS = {
  CREATE: '/shipments/create',
  GET_ALL: '/shipments',
  GET_USER_SHIPMENTS: '/shipments/user',
  GET_BY_TRACKING: '/shipments/tracking',
  UPDATE_STATUS: '/shipments/status'
};

// Contact form endpoint
export const CONTACT_PATHS = {
  SUBMIT: '/contact/submit'
};

// Database configuration
export const DB_CONFIG = {
  HOST: import.meta.env.VITE_DB_HOST || 'localhost',
  PORT: import.meta.env.VITE_DB_PORT || 27017,
  NAME: import.meta.env.VITE_DB_NAME || 'rocklogistics',
  USER: import.meta.env.VITE_DB_USER,
  PASSWORD: import.meta.env.VITE_DB_PASSWORD
};

// Frontend routes
export const FRONTEND_PATHS = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  BOOK_SHIPMENT: '/book-shipment',
  TRACK_SHIPMENT: '/track',
  CONTACT: '/contact',
  PROFILE: '/profile'
};