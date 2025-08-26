import axios from 'axios';
import { API_BASE_URL, AUTH_PATHS, SHIPMENT_PATHS, CONTACT_PATHS } from '../config/paths';

const API_URL = API_BASE_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true // Required for CSRF tokens
});

// Request interceptor for adding auth token and handling CSRF
api.interceptors.request.use(
  (config) => {
    // Add auth token
    const token = localStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Get CSRF token from cookie if exists
    const csrfToken = document.cookie
      .split('; ')
      .find(row => row.startsWith('XSRF-TOKEN'))
      ?.split('=')[1];
    
    if (csrfToken) {
      config.headers['X-XSRF-TOKEN'] = csrfToken;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('userToken');
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      console.error('Access forbidden');
    } else if (error.response?.status === 429) {
      console.error('Too many requests. Please try again later.');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post(AUTH_PATHS.LOGIN, credentials),
  register: (userData) => api.post(AUTH_PATHS.REGISTER, userData),
  getProfile: () => api.get(AUTH_PATHS.PROFILE),
  updateProfile: (data) => api.put(AUTH_PATHS.UPDATE_PROFILE, data)
};

// Shipment API
export const shipmentAPI = {
  createShipment: (shipmentData) => api.post(SHIPMENT_PATHS.CREATE, shipmentData),
  getAllShipments: () => api.get(SHIPMENT_PATHS.GET_ALL),
  getUserShipments: () => api.get(SHIPMENT_PATHS.GET_USER_SHIPMENTS),
  getByTracking: (trackingNumber) => api.get(`${SHIPMENT_PATHS.GET_BY_TRACKING}/${trackingNumber}`),
  updateStatus: (shipmentId, status) => api.put(`${SHIPMENT_PATHS.UPDATE_STATUS}/${shipmentId}`, { status })
};

// Contact API
export const contactAPI = {
  submitForm: (formData) => api.post(CONTACT_PATHS.SUBMIT, formData)
};

export default api;