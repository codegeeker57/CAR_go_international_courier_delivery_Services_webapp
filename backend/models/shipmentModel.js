import mongoose from 'mongoose';

const shipmentSchema = new mongoose.Schema({
  trackingNumber: {
    type: String,
    required: true,
    unique: true
  },
  sender: {
    name: {
      type: String,
      required: [true, 'Sender name is required']
    },
    phone: {
      type: String,
      required: [true, 'Sender phone is required']
    },
    email: String,
    address: {
      type: String,
      required: [true, 'Sender address is required']
    },
    aadharNumber: String
  },
  receiver: {
    name: {
      type: String,
      required: [true, 'Receiver name is required']
    },
    phone: {
      type: String,
      required: [true, 'Receiver phone is required']
    },
    email: String,
    address: {
      type: String,
      required: [true, 'Receiver address is required']
    }
  },
  package: {
    type: {
      type: String,
      enum: ['Document', 'Parcel', 'Heavy Goods'],
      required: true
    },
    weight: {
      type: Number,
      required: true
    },
    dimensions: {
      length: Number,
      width: Number,
      height: Number
    },
    description: String,
    declaredValue: Number
  },
  service: {
    type: String,
    enum: ['Standard', 'Express', 'Same Day'],
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery'],
    default: 'Pending'
  },
  statusHistory: [{
    status: String,
    location: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    notes: String
  }],
  pickupDate: Date,
  estimatedDeliveryDate: Date,
  actualDeliveryDate: Date,
  cost: {
    baseCharge: Number,
    additionalCharges: [{
      description: String,
      amount: Number
    }],
    totalAmount: Number
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed'],
    default: 'Pending'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Generate tracking number before saving
shipmentSchema.pre('save', async function(next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    this.trackingNumber = `CG${year}${month}${random}`;
  }
  next();
});

const Shipment = mongoose.model('Shipment', shipmentSchema);

export default Shipment;