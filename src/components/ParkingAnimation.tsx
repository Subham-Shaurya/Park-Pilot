import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import images - assuming they are in public/assets
// Since we are in CRA, we can reference public folder assets directly by string path if we want,
// or import them if they were in src. For simplicity in this specific task setup and since I moved them to public:
const IMAGES = [
  '/assets/parking_entry_closed_1767564951517.png',
  '/assets/parking_entry_opening_1767564967673.png',
  '/assets/parking_entry_open_1767564985430.png',
  '/assets/parking_entry_exit_1767565003256.png'
];

interface ParkingAnimationProps {
  onComplete: () => void;
}

const ParkingAnimation: React.FC<ParkingAnimationProps> = ({ onComplete }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    // Sequence timings (ms)
    const timings = [
      2000, // Closed for 2s
      1000, // Opening for 1s
      1000, // Open for 1s
      2000  // Exit for 2s
    ];

    if (currentImageIndex < IMAGES.length) {
      const timer = setTimeout(() => {
        if (currentImageIndex === IMAGES.length - 1) {
          onComplete();
        } else {
          setCurrentImageIndex((prev) => prev + 1);
        }
      }, timings[currentImageIndex]);

      return () => clearTimeout(timer);
    }
  }, [currentImageIndex, onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden">
      <AnimatePresence mode='wait'>
        <motion.img
          key={currentImageIndex}
          src={IMAGES[currentImageIndex]}
          alt={`Parking sequence step ${currentImageIndex + 1}`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>
      
      {/* Optional cinematic overlay/vignette */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/20 via-transparent to-black/20" />
    </div>
  );
};

export default ParkingAnimation;
