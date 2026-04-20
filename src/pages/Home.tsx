import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car, MapPin, History } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import StarField from '../components/StarField';
import BookingHistory from '../components/BookingHistory';

const cities = [
  { name: 'Mumbai', icon: 'Gateway of India', color: 'from-emerald-600 to-teal-600' },
  { name: 'Bangalore', icon: 'Vidhana Soudha', color: 'from-teal-500 to-cyan-500' },
  { name: 'Delhi', icon: 'India Gate', color: 'from-lime-500 to-emerald-500' },
  { name: 'Chennai', icon: 'Temple', color: 'from-emerald-500 to-cyan-600' },
  { name: 'Hyderabad', icon: 'Charminar', color: 'from-green-500 to-emerald-600' },
  { name: 'Pune', icon: 'Palace', color: 'from-emerald-500 to-teal-400' },
  { name: 'Kolkata', icon: 'Bridge', color: 'from-zinc-500 to-emerald-500' },
  { name: 'Ahmedabad', icon: 'Kite', color: 'from-teal-600 to-emerald-600' },
  { name: 'Jaipur', icon: 'Palace Wind', color: 'from-lime-400 to-emerald-500' },
  { name: 'Lucknow', icon: 'Gate', color: 'from-emerald-400 to-cyan-500' }
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showHistory, setShowHistory] = useState(false);

  const handleCitySelect = (city: string) => {
    navigate(`/malls?city=${city}`);
  };

  return (
    <div className="min-h-screen p-4 relative overflow-hidden">
      {/* Star Field Background */}
      <StarField />

      {/* Booking History Button */}
      <motion.button
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowHistory(true)}
        className="fixed top-24 right-4 z-30 glass-card p-4 rounded-full shadow-2xl flex items-center gap-2 text-white hover:bg-emerald-500/20 transition-colors"
      >
        <History className="w-6 h-6" />
        <span className="hidden md:block font-semibold">My Bookings</span>
      </motion.button>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 pt-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block p-6 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-3xl mb-6 shadow-2xl"
          >
            <Car className="w-16 h-16 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-6xl font-bold text-white mb-3"
          >
            Park Pilot
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center mb-4"
          >
            <img src="/assets/indian_flag.png" alt="Indian Flag" className="h-16 w-auto object-contain drop-shadow-lg" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-300"
          >
            Smart Parking Solutions
          </motion.p>
          {user && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-white mt-4"
            >
              Welcome, {user.name}! 👋
            </motion.p>
          )}
        </motion.div>

        {/* City Selection */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8 flex items-center justify-center gap-3">
            <MapPin className="w-8 h-8 text-emerald-400" />
            Select Your City
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cities.map((city, index) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.8 + index * 0.1 }
                }}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCitySelect(city.name)}
                className={`glass-card p-8 cursor-pointer group relative overflow-hidden border border-white/10 hover:border-white/30`}
              >
                {/* Gradient Background - Always visible but stronger on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${city.color} opacity-10 group-hover:opacity-30 transition-opacity duration-500`} />

                {/* Decorative glow */}
                <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${city.color} blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* Icon/Landmark Text styled nicely */}
                  <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${city.color} text-white bg-opacity-20`}>
                      Landmark
                    </span>
                    <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mt-2">
                      {city.icon}
                    </div>
                  </div>

                  <h3 className="text-4xl font-bold text-white mb-2">{city.name}</h3>
                  <p className="text-gray-400 group-hover:text-gray-200 transition-colors">Click to view {city.name}'s parking zones</p>

                  <motion.div
                    className="mt-6 flex items-center gap-2"
                    initial={{ x: -20, opacity: 0 }}
                    whileHover={{ x: 0, opacity: 1 }}
                  >
                    <div className={`p-2 rounded-full bg-gradient-to-r ${city.color}`}>
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white font-semibold">Explore Locations →</span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
        >
          {[
            {
              title: 'Real-time Availability',
              desc: 'Live slot updates every 5 seconds',
              icon: '📊',
              onClick: () => navigate('/malls?city=Delhi')
            },
            {
              title: 'Quick Booking',
              desc: 'Reserve in seconds with one click',
              icon: '⚡',
              onClick: () => navigate('/malls?city=Delhi')
            },
            {
              title: 'QR Code Entry',
              desc: 'Scan QR code for seamless access',
              icon: '📱',
              onClick: () => navigate('/qr-scanner')
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { delay: 1.3 + index * 0.1 }
              }}
              whileHover={{
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2, ease: "easeOut" }
              }}
              whileTap={{ scale: 0.95 }}
              onClick={feature.onClick}
              className="glass-card p-6 text-center cursor-pointer hover:bg-white/10 transition-colors"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                  delay: index * 0.2
                }}
                className="text-4xl mb-3"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.desc}</p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 + index * 0.1 }}
                className="text-emerald-400 text-sm mt-2 font-semibold"
              >
                Click to try →
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Booking History Sidebar */}
      <BookingHistory isOpen={showHistory} onClose={() => setShowHistory(false)} />
    </div>
  );
};

export default Home;

