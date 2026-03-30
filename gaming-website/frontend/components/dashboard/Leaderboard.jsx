'use client';
import { motion } from 'framer-motion';
import { 
  Crown, 
  User, 
  TrendingUp, 
  Medal 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const MEDAL_COLORS = {
  0: { icon: Crown, bg: 'from-yellow-400 to-orange-500', glow: 'shadow-yellow-500/50' },
  1: { icon: Medal, bg: 'from-gray-400 to-gray-500', glow: 'shadow-gray-500/50' },
  2: { icon: Medal, bg: 'from-orange-500 to-orange-400', glow: 'shadow-orange-500/50' }
};

export default function Leaderboard({ leaderboard, isCompact = false }) {
  const { user } = useAuth();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                 border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-6 md:p-8 
                 ${isCompact ? 'h-96' : ''}`}
    >
      <div className="flex items-center space-x-3 mb-6">
        <Trophy className="w-8 h-8 text-yellow-500 drop-shadow-lg" />
        <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 
                      dark:from-white bg-clip-text text-transparent">
          Leaderboard
        </h3>
        {!isCompact && (
          <span className="ml-auto text-sm text-gray-500 font-mono">
            Top 10 Players
          </span>
        )}
      </div>

      <div className="space-y-3">
        {leaderboard.map((player, index) => {
          const isMe = user?._id === player._id;
          const isTop3 = index < 3;
          const medal = MEDAL_COLORS[index];

          return (
            <motion.div
              key={player._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.02, 
                y: -2,
                boxShadow: isTop3 ? '0 20px 40px rgba(0,0,0,0.2)' : '0 10px 30px rgba(0,0,0,0.1)'
              }}
              className={`group relative p-4 rounded-2xl border transition-all cursor-pointer 
                        hover:shadow-xl hover:border-gray-300/50 dark:hover:border-gray-600/50
                        ${isMe 
                          ? 'border-blue-400 bg-blue-50/50 dark:bg-blue-900/30 shadow-blue-500/25' 
                          : 'border-transparent hover:border-gray-200/50 dark:hover:border-gray-700/50'
                        }`}
            >
              {/* Medal for Top 3 */}
              {isTop3 && (
                <motion.div
                  className={`absolute -left-3 top-1/2 -translate-y-1/2 w-12 h-12 
                            bg-gradient-to-br ${medal.bg} rounded-2xl flex items-center 
                            justify-center shadow-2xl ${medal.glow}`}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                >
                  <medal.icon className="w-6 h-6 text-white drop-shadow-lg" />
                </motion.div>
              )}

              <div className="flex items-center space-x-4 pl-4 md:pl-8">
                {/* Rank */}
                <motion.div
                  className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold 
                            text-lg shadow-md flex-shrink-0 transition-all ${
                              isTop3 
                                ? `bg-gradient-to-br ${medal.bg} text-white` 
                                : isMe 
                                  ? 'bg-blue-500 text-white' 
                                  : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                            }`}
                  animate={{ scale: isMe ? 1.1 : 1 }}
                >
                  {index + 1}
                </motion.div>

                {/* Player Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center 
                                   font-bold text-sm shadow-md ${
                                     isMe 
                                       ? 'bg-blue-500 text-white' 
                                       : 'bg-gradient-to-br from-gray-400 to-gray-500 text-white'
                                   }`}>
                      {player.username.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="font-bold text-sm truncate lg:text-base">
                      {player.username}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                    <BarChart3 className="w-3 h-3" />
                    <span>{player.winRate?.toFixed(1) || 0}% Win Rate</span>
                  </div>
                </div>

                {/* Points */}
                <div className="flex flex-col items-end space-y-1">
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 
                                drop-shadow-lg flex items-baseline space-x-1">
                    <span>{player.points?.toLocaleString()}</span>
                    <span className="text-lg font-normal">pts</span>
                  </div>
                  {!isCompact && (
                    <div className="flex items-center space-x-1 text-xs text-gray-400">
                      <TrendingUp className="w-3 h-3" />
                      <span>Lv. {player.profile?.level}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Me Badge */}
              {isMe && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-blue-500 text-white px-2 py-1 
                            rounded-full text-xs font-bold shadow-lg flex items-center space-x-1"
                >
                  <span>YOU</span>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Show More */}
      {!isCompact && (
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="mt-6 pt-6 border-t border-gray-200/50 dark:border-gray-700/50"
        >
          <Link href="/leaderboard">
            <div className="btn-secondary w-full flex items-center justify-center space-x-2">
              <Users className="w-5 h-5" />
              <span>View Full Leaderboard</span>
            </div>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}