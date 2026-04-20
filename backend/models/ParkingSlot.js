const mongoose = require('mongoose');

const parkingSlotSchema = new mongoose.Schema({
  slotId: {
    type: String,
    required: true,
    unique: true
  },
  mall: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  basement: {
    type: String,
    required: true,
    enum: ['B1', 'B2']
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ['Bike', 'Car', 'SUV', 'EV']
  },
  status: {
    type: String,
    enum: ['available', 'occupied', 'reserved', 'maintenance'],
    default: 'available'
  },
  reservedUntil: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Index for efficient queries
parkingSlotSchema.index({ mall: 1, vehicleType: 1, status: 1 });
parkingSlotSchema.index({ slotId: 1 });

module.exports = mongoose.model('ParkingSlot', parkingSlotSchema);

