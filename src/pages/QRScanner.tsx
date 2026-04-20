import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { QrCode, CheckCircle, XCircle, ArrowLeft, Camera, Scan } from 'lucide-react';
import api from '../utils/api';

const QRScanner: React.FC = () => {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [scannedData, setScannedData] = useState<any>(null);
  const [error, setError] = useState('');
  const [manualCode, setManualCode] = useState('');

  const handleManualScan = async () => {
    if (!manualCode.trim()) {
      setError('Please enter a booking ID');
      return;
    }

    setScanning(true);
    setError('');

    // Simulate QR code scanning
    setTimeout(async () => {
      try {
        // Try to parse as JSON (real QR code format from backend)
        let bookingData;
        let bookingId = manualCode;
        
        try {
          bookingData = JSON.parse(manualCode);
          // QR code contains: bookingId, slotId, mall, basement, vehicleNumber, timestamp
          bookingId = bookingData.bookingId || bookingData.id || manualCode;
        } catch {
          // If not JSON, treat as booking ID directly
          bookingId = manualCode;
        }

        // Verify booking exists
        const response = await api.get(`/bookings/${bookingId}`);

        if (response.data.booking && response.data.booking.status === 'active') {
          setScannedData({
            bookingId: response.data.booking._id,
            slotId: response.data.booking.slotId,
            basement: response.data.booking.basement,
            mall: response.data.booking.mall,
            vehicleNumber: response.data.booking.vehicleNumber,
            entryTime: response.data.booking.entryTime
          });
          setError('');
        } else {
          setError('Invalid or inactive booking');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Booking not found or invalid QR code');
      } finally {
        setScanning(false);
      }
    }, 1000);
  };

  const handleEntry = async () => {
    if (!scannedData) return;

    try {
      // In a real app, this would update the booking entry status
      // For simulation, we'll just show success
      setError('');
      alert(`Entry granted! Welcome to ${scannedData.mall}. Slot: ${scannedData.slotId}`);
      navigate('/');
    } catch (err: any) {
      setError('Failed to process entry');
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-white hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 text-center"
        >
          <div className="mb-8">
            <div className="inline-block p-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl mb-4">
              <QrCode className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">QR Code Scanner</h1>
            <p className="text-emerald-300">Scan your parking QR code for entry</p>
          </div>

          {/* Scanner Area */}
          <div className="mb-8">
            <div className="relative bg-black/50 rounded-xl p-8 border-2 border-dashed border-emerald-500/50">
              <div className="aspect-square max-w-md mx-auto relative">
                {/* Scanner overlay */}
                <div className="absolute inset-0 border-4 border-emerald-500 rounded-lg">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-emerald-400"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-emerald-400"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-emerald-400"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-emerald-400"></div>
                </div>
                
                {!scannedData && (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <Scan className="w-16 h-16 text-emerald-400 mx-auto mb-4 animate-pulse" />
                      <p className="text-gray-400">Position QR code within frame</p>
                    </div>
                  </div>
                )}

                {scannedData && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center justify-center h-full"
                  >
                    <CheckCircle className="w-16 h-16 text-green-500" />
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Manual Entry */}
          <div className="mb-6">
            <label className="block text-white mb-3 text-left">Or enter booking ID manually:</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                placeholder="Enter booking ID"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                onKeyPress={(e) => e.key === 'Enter' && handleManualScan()}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleManualScan}
                disabled={scanning}
                className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold disabled:opacity-50 flex items-center gap-2"
              >
                <Camera className="w-5 h-5" />
                {scanning ? 'Scanning...' : 'Scan'}
              </motion.button>
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg flex items-center gap-2"
            >
              <XCircle className="w-5 h-5" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Scanned Data Display */}
          {scannedData && !error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect p-6 rounded-xl mb-6 text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-xl font-bold text-white">QR Code Scanned Successfully!</h3>
              </div>
              
              <div className="space-y-3 text-white">
                <div className="flex justify-between">
                  <span className="text-gray-400">Slot ID:</span>
                  <span className="font-semibold">{scannedData.slotId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Basement:</span>
                  <span className="font-semibold">{scannedData.basement}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Mall:</span>
                  <span className="font-semibold">{scannedData.mall}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Vehicle:</span>
                  <span className="font-semibold">{scannedData.vehicleNumber}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEntry}
                className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-semibold text-lg"
              >
                Grant Entry
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default QRScanner;

