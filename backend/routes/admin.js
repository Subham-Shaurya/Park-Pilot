const express = require('express');
const Booking = require('../models/Booking');
const ParkingSlot = require('../models/ParkingSlot');
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// All admin routes require authentication and admin role
router.use(auth);
router.use(adminAuth);

// Get dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    // Total parked vehicles (active bookings)
    const totalParked = await Booking.countDocuments({ status: 'active' });

    // Slot occupancy
    const totalSlots = await ParkingSlot.countDocuments();
    const occupiedSlots = await ParkingSlot.countDocuments({ status: 'occupied' });
    const availableSlots = await ParkingSlot.countDocuments({ status: 'available' });
    const reservedSlots = await ParkingSlot.countDocuments({ status: 'reserved' });

    // Daily revenue
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayBookings = await Booking.find({
      paymentStatus: 'completed',
      createdAt: { $gte: today }
    });

    const dailyRevenue = todayBookings.reduce((sum, booking) => sum + (booking.amount || 0), 0);

    // Recent bookings
    const recentBookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('userId', 'name phone');

    // Occupancy by vehicle type
    const occupancyByType = await Booking.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$vehicleType', count: { $sum: 1 } } }
    ]);

    // Occupancy by mall
    const occupancyByMall = await Booking.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$mall', count: { $sum: 1 } } }
    ]);

    res.json({
      stats: {
        totalParked,
        slotOccupancy: {
          total: totalSlots,
          occupied: occupiedSlots,
          available: availableSlots,
          reserved: reservedSlots,
          occupancyRate: ((occupiedSlots / totalSlots) * 100).toFixed(2) + '%'
        },
        dailyRevenue,
        occupancyByType,
        occupancyByMall
      },
      recentBookings
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all bookings
router.get('/bookings', async (req, res) => {
  try {
    const { status, limit = 50 } = req.query;
    const query = status ? { status } : {};
    
    const bookings = await Booking.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .populate('userId', 'name phone email');

    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all slots
router.get('/slots', async (req, res) => {
  try {
    const { mall, vehicleType, status } = req.query;
    const query = {};
    
    if (mall) query.mall = mall;
    if (vehicleType) query.vehicleType = vehicleType;
    if (status) query.status = status;

    const slots = await ParkingSlot.find(query).sort({ slotId: 1 });
    res.json({ slots });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

