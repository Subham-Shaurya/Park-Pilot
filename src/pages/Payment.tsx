import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, CreditCard, ArrowRight, History } from 'lucide-react';
import api from '../utils/api';
import { Booking } from '../types';
import BookingHistory from '../components/BookingHistory';

const pricing: { [key: string]: number } = {
  'Bike': 20,
  'Car': 50,
  'SUV': 75,
  'EV': 40
};

const Payment: React.FC = () => {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('bookingId') || '';
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const [vehicleType, setVehicleType] = useState<string>('Car');
  const [showHistory, setShowHistory] = useState(false);

  const fetchBooking = useCallback(async () => {
    try {
      const response = await api.get(`/bookings/${bookingId}`);
      const bookingData = response.data.booking;
      setBooking(bookingData);
      setVehicleType(bookingData.vehicleType || 'Car');
    } catch (error) {
      console.error('Error fetching booking:', error);
    }
  }, [bookingId]);

  useEffect(() => {
    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId, fetchBooking]);

  const handlePayment = async () => {
    setProcessing(true);
    try {
      const response = await api.post('/bookings/payment', { bookingId });
      setBooking(response.data.booking);
      setPaid(true);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  if (paid && booking) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 max-w-2xl w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="mb-6"
          >
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
          </motion.div>

          <h1 className="text-4xl font-bold text-white mb-4">Payment Successful!</h1>
          <p className="text-xl text-emerald-300 mb-4">Your parking slot has been reserved</p>

          <div className="bg-white/10 p-4 rounded-lg mb-8 inline-block cursor-grab active:cursor-grabbing border border-emerald-500/30">
            <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Booking ID</p>
            <p className="text-2xl font-mono font-bold text-white tracking-widest select-all">
              {booking._id}
            </p>
          </div>

          <div className="glass-effect p-6 rounded-xl mb-8 text-left">
            <div className="grid grid-cols-2 gap-4 text-white mb-4">
              <div>
                <p className="text-gray-400">Slot ID</p>
                <p className="text-xl font-bold">{booking.slotId}</p>
              </div>
              <div>
                <p className="text-gray-400">Basement</p>
                <p className="text-xl font-bold">{booking.basement}</p>
              </div>
              <div>
                <p className="text-gray-400">Mall</p>
                <p className="text-xl font-bold">{booking.mall}</p>
              </div>
              <div>
                <p className="text-gray-400">Amount</p>
                <p className="text-xl font-bold">₹{booking.amount}</p>
              </div>
            </div>
          </div>

          {booking.qrCode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <p className="text-white mb-4 text-lg">Scan QR Code at Entry</p>
              <div className="inline-block p-4 bg-white rounded-xl mb-4">
                <img src={booking.qrCode} alt="QR Code" className="w-64 h-64" />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/qr-scanner')}
                className="text-emerald-400 hover:text-emerald-300 text-sm underline"
              >
                Test QR Scanner Simulation →
              </motion.button>
            </motion.div>
          )}

          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2"
            >
              Done
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowHistory(true)}
              className="glass-effect text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-2"
            >
              <History className="w-5 h-5" />
              View Bookings
            </motion.button>
          </div>
        </motion.div>

        {/* Booking History Sidebar */}
        <BookingHistory isOpen={showHistory} onClose={() => setShowHistory(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl mb-4">
            <CreditCard className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Complete Payment</h1>
          <p className="text-emerald-300">Reserve your parking slot</p>
        </div>

        <div className="glass-effect p-6 rounded-xl mb-6">
          <div className="space-y-4 text-white">
            <div className="flex justify-between">
              <span className="text-gray-400">Vehicle Type</span>
              <span className="font-semibold">{vehicleType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Parking Fee</span>
              <span className="font-semibold">₹{pricing[vehicleType] || 50}/hour</span>
            </div>
            <div className="border-t border-white/20 pt-4 flex justify-between text-xl">
              <span className="font-bold">Total</span>
              <span className="font-bold text-emerald-400">₹{pricing[vehicleType] || 50}</span>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePayment}
          disabled={processing}
          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {processing ? 'Processing...' : `Pay ₹${pricing[vehicleType] || 50}`}
        </motion.button>

        <p className="text-center text-gray-400 text-sm mt-4">
          This is a simulation. No real payment will be charged.
        </p>
      </motion.div>

      {/* Booking History Sidebar */}
      <BookingHistory isOpen={showHistory} onClose={() => setShowHistory(false)} />
    </div>
  );
};

export default Payment;

