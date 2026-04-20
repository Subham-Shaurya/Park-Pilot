import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car, LogOut, User, Settings, QrCode } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Don't show navbar on login/register pages
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass-effect p-4 mb-8"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg">
            <Car className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-1">
              Park Pilot
            </h1>
            <div className="text-xs">🇮🇳</div>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/qr-scanner"
            className="text-white hover:text-emerald-300 transition-colors flex items-center gap-2"
          >
            <QrCode className="w-5 h-5" />
            <span className="hidden md:block">QR Scanner</span>
          </Link>

          {user && (
            <div className="flex items-center gap-2 text-white">
              <User className="w-5 h-5" />
              <span className="hidden md:block">{user.name}</span>
            </div>
          )}

          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="text-white hover:text-emerald-300 transition-colors flex items-center gap-2"
            >
              <Settings className="w-5 h-5" />
              <span className="hidden md:block">Admin</span>
            </Link>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-2 text-white hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden md:block">Logout</span>
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

