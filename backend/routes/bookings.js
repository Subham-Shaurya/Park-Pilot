const express = require('express');
const QRCode = require('qrcode');
const Booking = require('../models/Booking');
const ParkingSlot = require('../models/ParkingSlot');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Complete payment and generate QR code
router.post('/payment', auth, async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findOne({ _id: bookingId, userId: req.user._id });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.paymentStatus === 'completed') {
      return res.status(400).json({ message: 'Payment already completed' });
    }

    // Calculate amount based on vehicle type (simplified pricing)
    const pricing = {
      'Bike': 20,
      'Car': 50,
      'SUV': 75,
      'EV': 40
    };
    const amount = pricing[booking.vehicleType] || 50;

    // Generate QR code
    const qrData = {
      bookingId: booking._id.toString(),
      slotId: booking.slotId,
      mall: booking.mall,
      basement: booking.basement,
      vehicleNumber: booking.vehicleNumber,
      timestamp: new Date().toISOString()
    };

    const qrCode = await QRCode.toDataURL(JSON.stringify(qrData));

    // Update booking
    booking.paymentStatus = 'completed';
    booking.amount = amount;
    booking.qrCode = qrCode;
    booking.status = 'active';
    booking.entryTime = new Date();

    // Update slot status
    const slot = await ParkingSlot.findOne({ slotId: booking.slotId });
    if (slot) {
      slot.status = 'occupied';
      slot.reservedUntil = null;
      await slot.save();
    }

    await booking.save();

    res.json({
      message: 'Payment completed successfully',
      booking: {
        id: booking._id,
        _id: booking._id,
        slotId: booking.slotId,
        basement: booking.basement,
        mall: booking.mall,
        city: booking.city,
        vehicleType: booking.vehicleType,
        vehicleNumber: booking.vehicleNumber,
        amount: booking.amount,
        qrCode: booking.qrCode,
        entryTime: booking.entryTime,
        status: booking.status,
        paymentStatus: booking.paymentStatus
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's active bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get booking by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user._id });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json({ booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Exit parking (mark exit time and calculate final fee)
router.post('/exit', auth, async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findOne({ 
      _id: bookingId, 
      userId: req.user._id,
      status: 'active'
    });

    if (!booking) {
      return res.status(404).json({ message: 'Active booking not found' });
    }

    // Calculate parking duration and final fee
    const exitTime = new Date();
    const entryTime = booking.entryTime || booking.bookingTime;
    const durationHours = (exitTime - entryTime) / (1000 * 60 * 60);
    const durationMinutes = Math.ceil(durationHours * 60);

    // Base pricing per hour
    const hourlyRate = {
      'Bike': 20,
      'Car': 50,
      'SUV': 75,
      'EV': 40
    };

    const baseRate = hourlyRate[booking.vehicleType] || 50;
    const hours = Math.ceil(durationHours);
    const finalAmount = baseRate * hours;

    // Release slot
    const slot = await ParkingSlot.findOne({ slotId: booking.slotId });
    if (slot) {
      slot.status = 'available';
      slot.reservedUntil = null;
      await slot.save();
    }

    // Delete the booking record as per new requirement
    await Booking.deleteOne({ _id: booking._id });

    res.json({
      message: 'Exit recorded successfully. Booking history removed.',
      booking: {
        id: booking._id,
        entryTime: booking.entryTime,
        exitTime: exitTime,
        durationMinutes,
        amount: finalAmount
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

