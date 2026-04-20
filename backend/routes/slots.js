const express = require('express');
const ParkingSlot = require('../models/ParkingSlot');
const Booking = require('../models/Booking');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get available slots by mall and vehicle type
router.get('/available', async (req, res) => {
  try {
    const { mall, vehicleType } = req.query;

    if (!mall || !vehicleType) {
      return res.status(400).json({ message: 'Mall and vehicle type are required' });
    }

    // Find available slots
    const availableSlots = await ParkingSlot.find({
      mall,
      vehicleType,
      status: 'available'
    }).sort({ slotId: 1 });

    // Also include reserved slots that have expired
    const now = new Date();
    const expiredReservedSlots = await ParkingSlot.find({
      mall,
      vehicleType,
      status: 'reserved',
      reservedUntil: { $lt: now }
    });

    // Update expired reserved slots to available
    for (const slot of expiredReservedSlots) {
      slot.status = 'available';
      slot.reservedUntil = null;
      await slot.save();
    }

    // Combine available and newly released slots
    const allAvailableSlots = [
      ...availableSlots,
      ...expiredReservedSlots
    ];

    // Group by basement
    const slotsByBasement = {
      B1: allAvailableSlots.filter(slot => slot.basement === 'B1'),
      B2: allAvailableSlots.filter(slot => slot.basement === 'B2')
    };

    // Count available slots
    const counts = {
      B1: slotsByBasement.B1.length,
      B2: slotsByBasement.B2.length,
      total: allAvailableSlots.length
    };

    res.json({
      mall,
      vehicleType,
      counts,
      slots: slotsByBasement
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reserve a slot
router.post('/reserve', auth, async (req, res) => {
  try {
    const { slotId, mall, vehicleType, basement, vehicleNumber } = req.body;

    if (!slotId || !mall || !vehicleType || !basement) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Find slot
    const slot = await ParkingSlot.findOne({ slotId, mall, vehicleType, basement });
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    if (slot.status !== 'available') {
      return res.status(400).json({ message: 'Slot is not available' });
    }

    // Reserve slot for 15 minutes
    const reservedUntil = new Date(Date.now() + 15 * 60 * 1000);
    slot.status = 'reserved';
    slot.reservedUntil = reservedUntil;
    await slot.save();

    // Create booking
    const booking = new Booking({
      userId: req.user._id,
      slotId,
      mall,
      city: slot.city,
      basement,
      vehicleType,
      vehicleNumber: vehicleNumber || req.user.vehicleDetails?.vehicleNumber || 'NA',
      reservedUntil,
      status: 'reserved',
      paymentStatus: 'pending'
    });

    await booking.save();

    res.json({
      message: 'Slot reserved successfully',
      booking: {
        id: booking._id,
        _id: booking._id,
        slotId,
        basement,
        reservedUntil
      },
      slot: {
        slotId: slot.slotId,
        basement: slot.basement,
        status: slot.status
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

