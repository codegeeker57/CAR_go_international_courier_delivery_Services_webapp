import asyncHandler from 'express-async-handler';
import Shipment from '../models/shipmentModel.js';
import { body, validationResult } from 'express-validator';
import xss from 'xss';
import rateLimit from 'express-rate-limit';

// Rate limiting for shipment creation
export const shipmentCreateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // limit each IP to 10 shipment creations per hour
  message: 'Too many shipments created, please try again after an hour'
});

// Shipment validation rules
export const shipmentValidation = [
  body('sender.name').trim().notEmpty().escape(),
  body('sender.phone').trim().matches(/^\+?[1-9]\d{1,14}$/).withMessage('Invalid phone number'),
  body('sender.address').trim().notEmpty().escape(),
  body('receiver.name').trim().notEmpty().escape(),
  body('receiver.phone').trim().matches(/^\+?[1-9]\d{1,14}$/).withMessage('Invalid phone number'),
  body('receiver.address').trim().notEmpty().escape(),
  body('packageDetails.weight').isFloat({ min: 0.1 }).withMessage('Weight must be greater than 0'),
  body('packageDetails.dimensions').optional().trim().escape(),
  body('packageDetails.description').trim().escape()
];

// Sanitize shipment input
const sanitizeShipmentInput = (data) => {
  const sanitized = {};
  Object.keys(data).forEach(key => {
    if (typeof data[key] === 'object' && data[key] !== null) {
      sanitized[key] = sanitizeShipmentInput(data[key]);
    } else {
      sanitized[key] = typeof data[key] === 'string' ? xss(data[key]) : data[key];
    }
  });
  return sanitized;
};

// @desc    Create a new shipment
// @route   POST /api/shipments
// @access  Private
export const createShipment = asyncHandler(async (req, res) => {
  // Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  // Sanitize input
  const sanitizedInput = sanitizeShipmentInput(req.body);

  const shipment = new Shipment({
    ...sanitizedInput,
    createdBy: req.user._id
  });

  const createdShipment = await shipment.save();
  res.status(201).json(createdShipment);
});

// @desc    Get all shipments
// @route   GET /api/shipments
// @access  Private/Admin
export const getShipments = asyncHandler(async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.page) || 1;

  const keyword = req.query.keyword
    ? {
        $or: [
          { trackingNumber: { $regex: req.query.keyword, $options: 'i' } },
          { 'sender.name': { $regex: req.query.keyword, $options: 'i' } },
          { 'receiver.name': { $regex: req.query.keyword, $options: 'i' } }
        ]
      }
    : {};

  const count = await Shipment.countDocuments({ ...keyword });
  const shipments = await Shipment.find({ ...keyword })
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({
    shipments,
    page,
    pages: Math.ceil(count / pageSize)
  });
});

// @desc    Get user shipments
// @route   GET /api/shipments/myshipments
// @access  Private
export const getMyShipments = asyncHandler(async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.page) || 1;

  const count = await Shipment.countDocuments({ createdBy: req.user._id });
  const shipments = await Shipment.find({ createdBy: req.user._id })
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({
    shipments,
    page,
    pages: Math.ceil(count / pageSize)
  });
});

// @desc    Get shipment by tracking number
// @route   GET /api/shipments/track/:trackingNumber
// @access  Public
export const getShipmentByTracking = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findOne({
    trackingNumber: req.params.trackingNumber
  });

  if (shipment) {
    res.json(shipment);
  } else {
    res.status(404);
    throw new Error('Shipment not found');
  }
});

// @desc    Get shipment by ID
// @route   GET /api/shipments/:id
// @access  Private
export const getShipmentById = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findById(req.params.id);

  if (shipment) {
    res.json(shipment);
  } else {
    res.status(404);
    throw new Error('Shipment not found');
  }
});

// @desc    Update shipment status
// @route   PUT /api/shipments/:id/status
// @access  Private/Admin
export const updateShipmentStatus = asyncHandler(async (req, res) => {
  const { status, location, notes } = req.body;

  const shipment = await Shipment.findById(req.params.id);

  if (shipment) {
    shipment.status = status || shipment.status;
    shipment.statusHistory.push({
      status,
      location,
      notes,
      timestamp: new Date()
    });

    if (status === 'Delivered') {
      shipment.actualDeliveryDate = new Date();
    }

    const updatedShipment = await shipment.save();
    res.json(updatedShipment);
  } else {
    res.status(404);
    throw new Error('Shipment not found');
  }
});

// @desc    Update shipment details
// @route   PUT /api/shipments/:id
// @access  Private/Admin
export const updateShipment = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findById(req.params.id);

  if (shipment) {
    Object.assign(shipment, req.body);
    const updatedShipment = await shipment.save();
    res.json(updatedShipment);
  } else {
    res.status(404);
    throw new Error('Shipment not found');
  }
});

// @desc    Delete shipment
// @route   DELETE /api/shipments/:id
// @access  Private/Admin
export const deleteShipment = asyncHandler(async (req, res) => {
  const shipment = await Shipment.findById(req.params.id);

  if (shipment) {
    await shipment.deleteOne();
    res.json({ message: 'Shipment removed' });
  } else {
    res.status(404);
    throw new Error('Shipment not found');
  }
});