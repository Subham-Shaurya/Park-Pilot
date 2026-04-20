import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, ParkingCircle } from 'lucide-react';

const mallsByCity: { [key: string]: string[] } = {
  Mumbai: ['Phoenix Palladium', 'R City Mall', 'Oberoi Mall', 'Infiniti Mall', 'Inorbit Mall Malad', 'High Street Phoenix', 'Growel\'s 101', 'Seawoods Grand Central', 'Viviana Mall', 'Rodeo Drive'],
  Bangalore: ['Phoenix Marketcity', 'UB City', 'Orion Mall', 'Mantri Square', 'VR Bengaluru', 'Forum Mall Koramangala', 'Garuda Mall', 'Bangalore Central', 'Royal Meenakshi Mall', 'Elements Mall'],
  Delhi: ['Select Citywalk', 'DLF Emporio', 'Pacific Mall', 'Ambience Mall Vasant Kunj', 'DLF Promenade', 'Ansal Plaza', 'Metro Walk', 'Vegas Mall', 'City Square', 'TDI Mall'],
  Chennai: ['Express Avenue', 'Phoenix Marketcity', 'Forum Vijaya Mall', 'Ampa Skywalk', 'Chennai Citi Centre', 'Spencer Plaza', 'Grand Galada', 'VR Chennai', 'Marina Mall', 'Chandra Metro Mall'],
  Hyderabad: ['Inorbit Mall', 'Sarath City Capital Mall', 'GVK One', 'Forum Sujana Mall', 'City Centre Mall', 'Manjeera Mall', 'Next Galleria', 'Hyderabad Central', 'GSM Mall', 'L&T Metro Mall'],
  Pune: ['Phoenix Marketcity', 'Seasons Mall', 'Amanora Mall', 'SGS Mall', 'Kumar Pacific Mall', 'Royal Heritage Mall', 'Westend Mall', 'Pavillion Mall', 'Xion Mall', 'Ishanya Mall'],
  Kolkata: ['South City Mall', 'Quest Mall', 'City Centre 1', 'City Centre 2', 'Acropolis Mall', 'Mani Square', 'Avani Riverside Mall', 'Forum Courtyard', 'Lake Mall', 'Diamond Plaza'],
  Ahmedabad: ['Alpha One Mall', 'Himalaya Mall', 'Acropolis Mall', 'Ahmedabad One', 'Iscon Mega Mall', 'Gulmohar Park', 'CG Square', 'Shree Balaji Agora', '4D Square', 'Devarc Mall'],
  Jaipur: ['World Trade Park', 'Pink Square', 'Triton Mall', 'MGF Metropolitan', 'City Mall', 'Crystal Palm', 'GT Central', 'Elements Mall', 'Saraogi Mansion', 'Apex Mall'],
  Lucknow: ['Phoenix Palassio', 'Saharan Ganj Mall', 'One Awadh Center', 'Fun Republic', 'Singapore Mall', 'Wave Mall', 'Riverside Mall', 'Umrao Mall', 'Crown Mall', 'Emerald Mall']
};

const Malls: React.FC = () => {
  const [searchParams] = useSearchParams();
  const city = searchParams.get('city') || '';
  const navigate = useNavigate();
  const malls = mallsByCity[city] || [];

  const handleMallSelect = (mall: string) => {
    navigate(`/vehicles?city=${city}&mall=${encodeURIComponent(mall)}`);
  };

  // Predefined gradients for cards to cycle through
  const cardGradients = [
    'from-emerald-600 to-teal-600',
    'from-teal-500 to-cyan-500',
    'from-lime-500 to-emerald-500',
    'from-emerald-500 to-cyan-600',
    'from-green-500 to-emerald-600',
    'from-zinc-500 to-emerald-500'
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-white hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Cities
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-3">{city}</h1>
          <p className="text-xl text-emerald-300">Select a Location</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {malls.map((mall, index) => {
            const gradient = cardGradients[index % cardGradients.length];

            return (
              <motion.div
                key={mall}
                initial={{ opacity: 0, y: 50 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.1 }
                }}
                whileHover={{
                  scale: 1.03,
                  y: -5,
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleMallSelect(mall)}
                className="glass-card p-8 cursor-pointer group relative overflow-hidden"
              >
                {/* Dynamic colored gradient background on hover or partial opacity */}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-4 bg-gradient-to-br ${gradient} rounded-xl shadow-lg`}>
                      <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-white">{mall}</h2>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-3 text-emerald-200">
                      <ParkingCircle className="w-5 h-5 text-emerald-400" />
                      <span className="font-medium">Smart Parking Available</span>
                    </div>

                    {/* Parking Details Added as requested */}
                    <div className="flex items-center gap-4 text-sm text-gray-300 bg-white/5 p-3 rounded-lg border border-white/10">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Basements</span>
                        <span className="font-bold text-white">B1, B2</span>
                      </div>
                      <div className="w-px h-8 bg-white/20"></div>
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Capacity</span>
                        <span className="font-bold text-white">~400 Slots</span>
                      </div>
                      <div className="w-px h-8 bg-white/20"></div>
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Status</span>
                        <span className="font-bold text-green-400">Open</span>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    className="flex items-center gap-2 font-semibold"
                    initial={{ x: -20, opacity: 0 }}
                    whileHover={{ x: 0, opacity: 1 }}
                  >
                    <span className={`text-transparent bg-clip-text bg-gradient-to-r ${gradient}`}>
                      View Availability
                    </span>
                    <span className="text-white">→</span>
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

export default Malls;

