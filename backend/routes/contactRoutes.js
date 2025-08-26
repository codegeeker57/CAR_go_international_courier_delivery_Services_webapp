import express from 'express';
import { submitContactForm, contactValidation, contactFormLimiter } from '../controllers/contactController.js';

const router = express.Router();

// Apply rate limiting and validation to contact form submission
router.post('/', contactFormLimiter, contactValidation, submitContactForm);

export default router;