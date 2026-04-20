import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, QrCode, MapPin, Car, Calendar, DollarSign } from 'lucide-react';
import api from '../utils/api';
import { Booking } from '../types';

interface BookingHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingHistory: React.FC<BookingHistoryProps> = ({ isOpen, onClose }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedQR, setSelectedQR] = useState<string | null>(null);

  const [exitingBooking, setExitingBooking] = useState<string | null>(null);
  const [exitStep, setExitStep] = useState<number>(0);
  const exitSteps = [
    "Identifying Vehicle...",
    "Calculating Fee Based on Duration...",
    "Verifying Payment...",
    "Opening Barrier..."
  ];

  useEffect(() => {
    if (isOpen) {
      fetchBookings();
    }
  }, [isOpen]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await api.get('/bookings/my-bookings');
      setBookings(response.data.bookings || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleExit = async (bookingId: string) => {
    setExitingBooking(bookingId);

    // Simulate steps
    for (let i = 0; i < exitSteps.length; i++) {
      setExitStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    try {
      await api.post('/bookings/exit', { bookingId });
      // Refresh list (booking will be gone)
      fetchBookings();
    } catch (error) {
      console.error('Exit failed:', error);
      alert('Exit process failed. Please try again.');
    } finally {
      setExitingBooking(null);
      setExitStep(0);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Exit Simulation Modal */}
          {exitingBooking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4"
            >
              <div className="glass-card max-w-sm w-full p-8 text-center space-y-6">
                <div className="relative w-20 h-20 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-emerald-500/30 animate-ping"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-t-emerald-500 animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Car className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Processing Exit</h3>
                  <p className="text-emerald-300 min-h-[3rem] transition-all duration-300">
                    {exitSteps[exitStep]}
                  </p>
                </div>

                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                    initial={{ width: "0%" }}
                    animate={{ width: `${((exitStep + 1) / exitSteps.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-br from-zinc-900 via-emerald-900 to-zinc-900 z-50 shadow-2xl overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-white flex items-center gap-2">
                  <Calendar className="w-8 h-8 text-emerald-400" />
                  My Bookings
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </motion.button>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
                </div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-12">
                  <Car className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">No bookings yet</p>
                  <p className="text-gray-500 text-sm mt-2">Your booking history will appear here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking, index) => (
                    <motion.div
                      key={booking._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-card p-5 rounded-xl"
                    >
                      {/* Booking Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-5 h-5 text-emerald-400" />
                            <h3 className="text-xl font-bold text-white">{booking.mall}</h3>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <Car className="w-4 h-4" />
                              {booking.vehicleType}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {formatDate(booking.bookingTime)}
                            </span>
                          </div>
                        </div>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${booking.status === 'active'
                              ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                              : booking.status === 'completed'
                                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                                : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                            }`}
                        >
                          {booking.status.toUpperCase()}
                        </motion.div>
                      </div>

                      {/* Booking Details */}
                      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                        <div>
                          <p className="text-gray-400">Slot ID</p>
                          <p className="text-white font-semibold">{booking.slotId}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Basement</p>
                          <p className="text-white font-semibold">{booking.basement}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Vehicle Number</p>
                          <p className="text-white font-semibold">{booking.vehicleNumber || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Amount</p>
                          <p className="text-white font-semibold flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {booking.amount || 0}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
                        {booking.qrCode && booking.status === 'active' && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedQR(selectedQR === booking._id ? null : booking._id)}
                            className="flex-1 flex items-center justify-center gap-2 p-2 bg-emerald-500/20 hover:bg-emerald-500/30 rounded-lg transition-colors text-sm text-white font-semibold"
                          >
                            <QrCode className="w-4 h-4" />
                            {selectedQR === booking._id ? 'Hide' : 'Show'} QR
                          </motion.button>
                        )}

                        {booking.status === 'active' && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleExit(booking._id)}
                            disabled={!!exitingBooking}
                            className="flex-1 flex items-center justify-center gap-2 p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors text-sm text-red-200 font-semibold border border-red-500/30"
                          >
                            <Car className="w-4 h-4" />
                            Exit Parking
                          </motion.button>
                        )}
                      </div>

                      {/* QR Display */}
                      <AnimatePresence>
                        {selectedQR === booking._id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 flex justify-center">
                              <div className="p-4 bg-white rounded-xl">
                                <img
                                  src={booking.qrCode}
                                  alt="QR Code"
                                  className="w-48 h-48"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Entry/Exit Times */}
                      {(booking.entryTime || booking.exitTime) && (
                        <div className="mt-4 pt-4 border-t border-white/10 text-xs text-gray-400 space-y-1">
                          {booking.entryTime && (
                            <p>Entry: {formatDate(booking.entryTime)}</p>
                          )}
                          {booking.exitTime && (
                            <p>Exit: {formatDate(booking.exitTime)}</p>
                          )}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookingHistory;
