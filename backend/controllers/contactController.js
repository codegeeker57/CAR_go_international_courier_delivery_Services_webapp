import asyncHandler from 'express-async-handler';
import { body, validationResult } from 'express-validator';
import xss from 'xss';
import rateLimit from 'express-rate-limit';

// Rate limiting for contact form submissions
export const contactFormLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // limit each IP to 5 contact form submissions per hour
  message: 'Too many contact form submissions, please try again after an hour'
});

// Contact form validation rules
export const contactValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .escape(),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please enter a valid email address'),
  body('subject')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Subject must be between 5 and 100 characters')
    .escape(),
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters')
    .escape()
];

// Sanitize contact form input
const sanitizeContactInput = (data) => {
  return {
    name: xss(data.name),
    email: xss(data.email),
    subject: xss(data.subject),
    message: xss(data.message)
  };
};

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
export const submitContactForm = asyncHandler(async (req, res) => {
  // Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  // Sanitize input
  const sanitizedInput = sanitizeContactInput(req.body);

  // Here you would typically save to database or send email
  // For now, just return success response
  res.status(200).json({
    success: true,
    message: 'Contact form submitted successfully',
    data: sanitizedInput
  });
});