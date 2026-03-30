'use client';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Users, 
  TrendingUp, 
  Wallet, 
  Star, 
  BarChart3,
  Gamepad2 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useGames } from '../../hooks/useGames';
import Leaderboard from './Leaderboard';
import Wallet from './Wallet';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user } = useAuth();
  const { 
    leaderboard, 
    claimDailyBonus, 
    loading: gamesLoading 
  } = useGames();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <Trophy className="w-24 h-24 mx-auto mb-8 text-gray-300" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Login Required</h1>
          <p className="text-gray-600 mb-8">Sign in to view your gaming dashboard</p>
          <Link href="/auth/login">
            <div className="btn-primary inline-flex items-center space-x-2 px-8 py-4">
              <span>Go to Login</span>
            </div>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {/* Points */}
          <div className="group relative bg-gradient-to-br from-emerald-500 to-emerald-600 
                         text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl 
                         hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-16 h-16 
                             bg-white/20 rounded-2xl mb-4 mx-auto">
                <Wallet className="w-8 h-8" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-black mb-1">{user.points?.toLocaleString()}</div>
                <div className="text-emerald-100 font-bold uppercase tracking-wide text-sm">
                  Total Points
                </div>
              </div>
            </div>
          </div>

          {/* Wins */}
          <div className="group relative bg-gradient-to-br from-blue-500 to-indigo-600 
                         text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl 
                         hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-16 h-16 
                             bg-white/20 rounded-2xl mb-4 mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-black mb-1">{user.wins}</div>
                <div className="text-blue-100 font-bold uppercase tracking-wide text-sm">
                  Total Wins
                </div>
              </div>
            </div>
          </div>

          {/* Win Rate */}
          <div className="group relative bg-gradient-to-br from-purple-500 to-pink-600 
                         text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl 
                         hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-16 h-16 
                             bg-white/20 rounded-2xl mb-4 mx-auto">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-black mb-1">
                  {user.winRate ? user.winRate.toFixed(1) : 0}%
                </div>
                <div className="text-purple-100 font-bold uppercase tracking-wide text-sm">
                  Win Rate
                </div>
              </div>
            </div>
          </div>

          {/* Level */}
          <div className="group relative bg-gradient-to-br from-orange-500 to-red-600 
                         text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl 
                         hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-16 h-16 
                             bg-white/20 rounded-2xl mb-4 mx-auto">
                <Star className="w-8 h-8" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-black mb-1">Lv. {user.profile?.level}</div>
                <div className="text-orange-100 font-bold uppercase tracking-wide text-sm">
                  Player Level
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Quick Actions */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                           p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
              
              <h2 className="text-2xl font-bold mb-8 bg-gradient-to-r from-gray-900 
                            to-gray-700 dark:from-white bg-clip-text text-transparent">
                Quick Play
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="game-card text-center"
                >
                  <Gamepad2 className="w-16 h-16 mx-auto mb-4 text-orange-500 animate-bounce-slow" />
                  <h3 className="text-xl font-bold mb-2">Ludo</h3>
                  <p className="text-gray-600 mb-6">Play with friends or random</p>
                  <Link href="/ludo">
                    <div className="btn-primary w-full">Play Ludo</div>
                  </Link>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="game-card text-center"
                >
                  <Trophy className="w-16 h-16 mx-auto mb-4 text-emerald-500 animate-pulse-glow" />
                  <h3 className="text-xl font-bold mb-2">Cricket Predictor</h3>
                  <p className="text-gray-600 mb-6">Predict winners, win points</p>
                  <Link href="/cricket">
                    <div className="btn-primary w-full">Predict Now</div>
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                           p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
              <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-gray-900 
                            to-gray-700 dark:from-white bg-clip-text text-transparent">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {user.recentGames?.slice(0, 5).map((game, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-gray-50/50 
                              dark:bg-gray-800/50 rounded-2xl hover:bg-gray-100 
                              dark:hover:bg-gray-700/50 transition-all"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center 
                                   font-bold text-sm shadow-md ${
                                     game.result === 'win' 
                                       ? 'bg-emerald-500 text-white' 
                                       : 'bg-gray-500 text-white'
                                   }`}>
                      {game.gameType === 'ludo' ? '🎲' : '🏏'}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{game.gameType.toUpperCase()}</p>
                      <p className="text-xs text-gray-500">{new Date(game.date).toLocaleDateString()}</p>
                    </div>
                    <div className={`font-bold text-sm px-3 py-1 rounded-full ${
                      game.result === 'win' 
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' 
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
                    }`}>
                      {game.points > 0 ? `+${game.points}` : game.points}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Leaderboard & Wallet */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 lg:sticky lg:top-8 lg:h-screen lg:overflow-y-auto"
          >
            <Leaderboard leaderboard={leaderboard.slice(0, 10)} />
            <Wallet user={user} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}