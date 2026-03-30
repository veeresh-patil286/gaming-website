'use client';
import { motion } from 'framer-motion';
import { 
  Wallet as WalletIcon, 
  Star, 
  Gift, 
  UserPlus, 
  TrendingUp 
} from 'lucide-react';
import { useGames } from '../../hooks/useGames';
import toast from 'react-hot-toast';

export default function Wallet({ user }) {
  const { claimDailyBonus } = useGames();
  const [dailyBonusLoading, setDailyBonusLoading] = useState(false);

  const handleDailyBonus = async () => {
    setDailyBonusLoading(true);
    try {
      const result = await claimDailyBonus();
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message || 'Bonus already claimed');
      }
    } catch (error) {
      toast.error('Failed to claim bonus');
    } finally {
      setDailyBonusLoading(false);
    }
  };

  const isBonusAvailable = () => {
    const today = new Date().toDateString();
    const lastClaim = localStorage.getItem('lastBonusClaim');
    return lastClaim !== today;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white 
                rounded-3xl p-8 shadow-2xl hover:shadow-3xl hover:-translate-y-2 
                transition-all duration-300 overflow-hidden relative"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
      <div className="absolute top-4 right-4 w-32 h-32 bg-white/20 rounded-full blur-xl" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-16 h-16 bg-white/30 backdrop-blur-xl rounded-2xl 
                           flex items-center justify-center shadow-xl">
              <WalletIcon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-black">Wallet</h3>
              <p className="text-emerald-100 text-sm">Your gaming balance</p>
            </div>
          </div>
        </div>

        {/* Balance */}
        <div className="text-center mb-8">
          <div className="text-5xl md:text-6xl font-black mb-2 bg-gradient-to-r 
                         from-white to-emerald-200 bg-clip-text text-transparent 
                         drop-shadow-2xl">
            {user.points?.toLocaleString()}
          </div>
          <div className="text-emerald-100 font-bold uppercase tracking-wide text-lg">
            Points
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          
          {/* Daily Bonus */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!isBonusAvailable() || dailyBonusLoading}
            onClick={handleDailyBonus}
            className={`group relative p-4 rounded-2xl backdrop-blur-xl shadow-lg 
                      transition-all border-2 overflow-hidden flex flex-col items-center 
                      space-y-2 h-full ${
                        isBonusAvailable() && !dailyBonusLoading
                          ? 'bg-white/20 border-yellow-300/50 hover:border-yellow-400/70 cursor-pointer'
                          : 'bg-white/10 border-gray-400/30 cursor-not-allowed opacity-60'
                      }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md 
                           transition-all group-hover:scale-110 ${
                             isBonusAvailable() 
                               ? 'bg-gradient-to-br from-yellow-400 to-orange-500' 
                               : 'bg-gray-500/50'
                           }`}>
              <Star className="w-6 h-6 text-white" />
            </div>
            <div className="text-center">
              <div className="font-bold text-sm">Daily Bonus</div>
              <div className="text-xs text-emerald-100">+100 pts</div>
            </div>
            {dailyBonusLoading && (
              <div className="absolute inset-0 bg-white/20 flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin" />
              </div>
            )}
          </motion.button>

          {/* Referral */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative p-4 rounded-2xl backdrop-blur-xl shadow-lg 
                      transition-all border-2 border-purple-300/50 hover:border-purple-400/70 
                      hover:shadow-purple-500/25 cursor-pointer flex flex-col items-center 
                      space-y-2 h-full bg-white/20 hover:bg-white/30"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 
                           rounded-xl flex items-center justify-center shadow-md 
                           group-hover:scale-110 transition-all">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <div className="text-center">
              <div className="font-bold text-sm">Invite Friend</div>
              <div className="text-xs text-emerald-100">+150 pts</div>
            </div>
          </motion.button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <div className="font-bold text-lg mb-1 text-emerald-200">{user.wins}</div>
            <div className="text-emerald-100 text-xs uppercase tracking-wide">Wins</div>
          </div>
          <div>
            <div className="font-bold text-lg mb-1 text-emerald-200">
              {user.gamesPlayed}
            </div>
            <div className="text-emerald-100 text-xs uppercase tracking-wide">Played</div>
          </div>
          <div>
            <div className="font-bold text-lg mb-1 text-emerald-200">
              {user.winRate ? user.winRate.toFixed(1) : 0}%
            </div>
            <div className="text-emerald-100 text-xs uppercase tracking-wide">Win Rate</div>
          </div>
        </div>

        {/* Referral Code */}
        {user.referralCode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 pt-6 border-t border-white/20"
          >
            <div className="bg-white/30 backdrop-blur-xl rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-emerald-100">Referral Code</span>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(user.referralCode);
                    toast.success('Code copied!');
                  }}
                  className="p-1 hover:bg-white/20 rounded-lg transition-all"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-white/50 rounded-lg px-4 py-2 font-mono font-bold 
                             text-emerald-900 text-lg tracking-wider">
                {user.referralCode}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}