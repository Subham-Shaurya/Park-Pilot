import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ParkingCircle, RefreshCw, Clock } from 'lucide-react';
import api from '../utils/api';
import { SlotAvailability } from '../types';

const SlotSelection: React.FC = () => {
  const [searchParams] = useSearchParams();
  const city = searchParams.get('city') || '';
  const mall = searchParams.get('mall') || '';
  const vehicleType = searchParams.get('vehicleType') || '';
  const navigate = useNavigate();
  const [availability, setAvailability] = useState<SlotAvailability | null>(null);
  const [reserving, setReserving] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchAvailability = useCallback(async () => {
    if (!mall || !vehicleType) return;

    try {
      const response = await api.get('/slots/available', {
        params: { mall, vehicleType }
      });
      setAvailability(response.data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching availability:', error);
    }
  }, [mall, vehicleType]);

  useEffect(() => {
    if (!mall || !vehicleType) return;

    fetchAvailability(); // Initial fetch
    const interval = setInterval(() => {
      fetchAvailability(); // Refresh every 5 seconds
    }, 5000);

    return () => clearInterval(interval);
  }, [mall, vehicleType, fetchAvailability]); // Re-fetch when mall or vehicleType changes

  const handleSlotReserve = async (slotId: string, basement: string) => {
    setReserving(true);
    try {
      const response = await api.post('/slots/reserve', {
        slotId,
        mall,
        vehicleType,
        basement
      });
      
      navigate(`/payment?bookingId=${response.data.booking.id || response.data.booking._id}`);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to reserve slot. Please try again.');
      fetchAvailability();
    } finally {
      setReserving(false);
    }
  };

  if (!availability) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading available slots...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(`/vehicles?city=${city}&mall=${encodeURIComponent(mall)}`)}
          className="mb-6 flex items-center gap-2 text-white hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">{mall}</h1>
          <p className="text-xl text-emerald-300">{vehicleType} Parking</p>
          {availability && (
            <div className="mt-4 space-y-2">
              <p className="text-lg text-white">
                Available: <span className="text-emerald-400 font-bold">{availability.counts.total} slots</span>
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <Clock className="w-4 h-4" />
                <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Auto-refreshing...</span>
              </div>
            </div>
          )}
        </motion.div>

        {availability && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(['B1', 'B2'] as const).map((basement) => (
              <motion.div
                key={basement}
                initial={{ opacity: 0, x: basement === 'B1' ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <ParkingCircle className="w-8 h-8 text-emerald-400" />
                  <h2 className="text-3xl font-bold text-white">Basement {basement}</h2>
                  <span className="ml-auto text-emerald-400 font-bold text-xl">
                    {availability.counts[basement]} available
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-3 max-h-96 overflow-y-auto">
                  {availability.slots[basement].length === 0 ? (
                    <div className="col-span-5 text-center text-gray-400 py-8">
                      No slots available in {basement}
                    </div>
                  ) : (
                    availability.slots[basement].map((slot, index) => (
                      <motion.button
                        key={slot.slotId}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.02 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleSlotReserve(slot.slotId, basement)}
                        disabled={reserving || slot.status !== 'available'}
                        className={`p-4 rounded-lg font-bold text-sm transition-all ${
                          slot.status === 'available'
                            ? 'bg-green-500/20 border-2 border-green-500 text-white hover:bg-green-500/40 hover:scale-110 hover:shadow-lg hover:shadow-green-500/50'
                            : 'bg-gray-500/20 border-2 border-gray-500 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {slot.slotId.split('-').pop()}
                      </motion.button>
                    ))
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {reserving && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <div className="glass-card p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
              <p className="text-white text-xl">Reserving slot...</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SlotSelection;

