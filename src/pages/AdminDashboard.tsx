import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Users, DollarSign, ParkingCircle, TrendingUp } from 'lucide-react';
import api from '../utils/api';

interface DashboardStats {
  totalParked: number;
  slotOccupancy: {
    total: number;
    occupied: number;
    available: number;
    reserved: number;
    occupancyRate: string;
  };
  dailyRevenue: number;
  occupancyByType: Array<{ _id: string; count: number }>;
  occupancyByMall: Array<{ _id: string; count: number }>;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading dashboard...</div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Parked Vehicles',
      value: stats.totalParked,
      icon: Users,
      color: 'from-cyan-500 to-cyan-500'
    },
    {
      title: 'Slot Occupancy',
      value: `${stats.slotOccupancy.occupancyRate}`,
      icon: ParkingCircle,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Daily Revenue',
      value: `₹${stats.dailyRevenue}`,
      icon: DollarSign,
      color: 'from-yellow-500 to-amber-500'
    },
    {
      title: 'Occupied Slots',
      value: `${stats.slotOccupancy.occupied}/${stats.slotOccupancy.total}`,
      icon: BarChart3,
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-xl text-emerald-300">Park Pilot Analytics</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card p-6 bg-gradient-to-br ${stat.color} bg-opacity-20`}
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-gray-300 text-sm mb-2">{stat.title}</h3>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              Occupancy by Vehicle Type
            </h2>
            <div className="space-y-4">
              {stats.occupancyByType.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-white font-semibold">{item._id}</span>
                  <div className="flex items-center gap-4">
                    <div className="w-32 h-3 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.count / stats.totalParked) * 100}%` }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                      />
                    </div>
                    <span className="text-emerald-400 font-bold w-12 text-right">{item.count}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-emerald-400" />
              Occupancy by Mall
            </h2>
            <div className="space-y-4">
              {stats.occupancyByMall.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-white font-semibold">{item._id}</span>
                  <div className="flex items-center gap-4">
                    <div className="w-32 h-3 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.count / stats.totalParked) * 100}%` }}
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                      />
                    </div>
                    <span className="text-green-400 font-bold w-12 text-right">{item.count}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

