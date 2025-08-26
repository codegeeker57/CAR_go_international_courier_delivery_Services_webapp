import express from 'express';
import {
  createShipment,
  getShipments,
  getMyShipments,
  getShipmentByTracking,
  getShipmentById,
  updateShipmentStatus,
  updateShipment,
  deleteShipment
} from '../controllers/shipmentController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/track/:trackingNumber', getShipmentByTracking);

// Protected routes
router.route('/')
  .post(protect, createShipment)
  .get(protect, admin, getShipments);

router.get('/myshipments', protect, getMyShipments);

router.route('/:id')
  .get(protect, getShipmentById)
  .put(protect, admin, updateShipment)
  .delete(protect, admin, deleteShipment);

router.put('/:id/status', protect, admin, updateShipmentStatus);

export default router;