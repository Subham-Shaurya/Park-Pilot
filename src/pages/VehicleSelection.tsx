import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bike, Car, Truck, Zap } from 'lucide-react';
import api from '../utils/api';
import { SlotAvailability } from '../types';

const vehicleTypes = [
  { type: 'Bike', icon: Bike, color: 'from-cyan-500 to-cyan-500', price: 20 },
  { type: 'Car', icon: Car, color: 'from-green-500 to-emerald-500', price: 50 },
  { type: 'SUV', icon: Truck, color: 'from-orange-500 to-red-500', price: 75 },
  { type: 'EV', icon: Zap, color: 'from-yellow-500 to-amber-500', price: 40 }
];

const VehicleSelection: React.FC = () => {
  const [searchParams] = useSearchParams();
  const city = searchParams.get('city') || '';
  const mall = searchParams.get('mall') || '';
  const navigate = useNavigate();
  const [availability, setAvailability] = useState<SlotAvailability | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAvailability = useCallback(async (vehicleType: string) => {
    setLoading(true);
    try {
      const response = await api.get('/slots/available', {
        params: { mall, vehicleType }
      });
      setAvailability(response.data);
    } catch (error) {
      console.error('Error fetching availability:', error);
    } finally {
      setLoading(false);
    }
  }, [mall]);

  useEffect(() => {
    // Fetch availability for the first vehicle type as preview
    fetchAvailability('Car');
  }, [fetchAvailability]);

  const handleVehicleSelect = (vehicleType: string) => {
    navigate(`/slots?city=${city}&mall=${encodeURIComponent(mall)}&vehicleType=${vehicleType}`);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(`/malls?city=${city}`)}
          className="mb-6 flex items-center gap-2 text-white hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Malls
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">{mall}</h1>
          <p className="text-xl text-emerald-300">{city}</p>
        </motion.div>

        {availability && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card p-6 mb-8 text-center"
          >
            <p className="text-white text-lg mb-2">
              Total Available Slots: <span className="text-emerald-400 font-bold text-2xl">{availability.counts.total}</span>
            </p>
            <div className="flex justify-center gap-6 text-sm text-gray-300">
              <span>B1: {availability.counts.B1}</span>
              <span>B2: {availability.counts.B2}</span>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicleTypes.map((vehicle, index) => {
            const Icon = vehicle.icon;
            return (
              <motion.div
                key={vehicle.type}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleVehicleSelect(vehicle.type)}
                onMouseEnter={() => fetchAvailability(vehicle.type)}
                className="glass-card p-6 cursor-pointer group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${vehicle.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <div className="relative z-10">
                  <div className={`p-4 bg-gradient-to-br ${vehicle.color} rounded-xl w-fit mb-4 mx-auto`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 text-center">{vehicle.type}</h3>
                  <p className="text-gray-300 text-center mb-4">₹{vehicle.price}/hour</p>
                  <motion.div
                    className="text-center text-emerald-400 font-semibold"
                    initial={{ x: -20, opacity: 0 }}
                    whileHover={{ x: 0, opacity: 1 }}
                  >
                    Select →
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VehicleSelection;

