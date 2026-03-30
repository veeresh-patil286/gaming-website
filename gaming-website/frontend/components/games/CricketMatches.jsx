'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Cricket, 
  Clock, 
  TrendingUp, 
  Users, 
  Award 
} from 'lucide-react';
import { cricketAPI } from '../../lib/api';
import toast from 'react-hot-toast';

export default function CricketMatches({ initialMatches = [] }) {
  const [matches, setMatches] = useState(initialMatches);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('upcoming');

  const fetchMatches = useCallback(async (status = 'upcoming') => {
    try {
      setLoading(true);
      const { data } = await cricketAPI.upcoming({ status, limit: 12 });
      if (data.success) {
        setMatches(data.matches);
      }
    } catch (error) {
      toast.error('Failed to load matches');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMatches(tab);
  }, [tab, fetchMatches]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      upcoming: 'from-emerald-500 to-green-600',
      live: 'from-red-500 to-orange-600',
      completed: 'from-gray-500 to-gray-600'
    };
    return colors[status] || 'from-gray-500 to-gray-600';
  };

  const tabs = [
    { id: 'upcoming', label: 'Upcoming', icon: Clock },
    { id: 'live', label: 'Live', icon: TrendingUp },
    { id: 'completed', label: 'Completed', icon: Award }
  ];

  if (loading && !matches.length) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton h-80 rounded-3xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 justify-center">
        {tabs.map(({ id, label, icon: Icon }) => (
          <motion.button
            key={id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold text-sm 
                       transition-all shadow-lg ${
                         tab === id
                           ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-xl'
                           : 'bg-white/70 dark:bg-gray-900/70 hover:shadow-xl border border-gray-200/50'
                       }`}
            onClick={() => setTab(id)}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </motion.button>
        ))}
      </div>

      {/* Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((match, index) => (
          <motion.div
            key={match._id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="game-card group overflow-hidden"
          >
            {/* Match Status Badge */}
            <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold 
                           bg-gradient-to-r ${getStatusColor(match.status)} text-white shadow-lg`}>
              {match.status.toUpperCase()}
            </div>

            {/* Teams */}
            <div className="relative z-10 p-6 h-48 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Team 1 */}
                <div className="flex items-center justify-between group-hover:scale-105 transition-transform">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 
                                   rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-lg font-bold text-white">
                        {match.team1.flag}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-tight">
                        {match.team1.name}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <span>{match.team1Predictions}</span>
                        <Users className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                  <div className="text-2xl font-black text-gray-900 dark:text-white">
                    {match.team1.odds.toFixed(1)}x
                  </div>
                </div>

                {/* VS */}
                <div className="flex items-center justify-center mx-4 my-2">
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-800 rounded-xl 
                                 flex items-center justify-center shadow-md">
                    <span className="font-bold text-lg text-gray-600 dark:text-gray-400">VS</span>
                  </div>
                </div>

                {/* Team 2 */}
                <div className="flex items-center justify-between group-hover:scale-105 transition-transform">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 
                                   rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-lg font-bold text-white">
                        {match.team2.flag}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-tight">
                        {match.team2.name}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <span>{match.team2Predictions}</span>
                        <Users className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                  <div className="text-2xl font-black text-gray-900 dark:text-white">
                    {match.team2.odds.toFixed(1)}x
                  </div>
                </div>
              </div>

              {/* Match Time & Total Predictions */}
              <div className="pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
                <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                  <span>{formatDate(match.date)}</span>
                  <span>{match.totalPredictions} predictions</span>
                </div>
                
                {match.winner ? (
                  <div className="text-center py-2 px-3 bg-green-100 dark:bg-green-900/50 
                                 rounded-xl text-xs font-bold text-green-800 dark:text-green-200">
                    ✅ {match.winner.name} won!
                  </div>
                ) : (
                  <Link href={`/cricket/${match.matchId}`}>
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 
                                text-white py-3 px-4 rounded-2xl font-bold text-sm 
                                text-center shadow-lg hover:shadow-xl transition-all cursor-pointer"
                    >
                      Predict Winner
                    </motion.div>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* No Matches */}
      {!loading && !matches.length && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-24 col-span-full"
        >
          <div className="w-32 h-32 mx-auto mb-8 bg-gray-100 rounded-3xl flex items-center 
                         justify-center">
            <Cricket className="w-16 h-16 text-gray-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">No matches found</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Check back later for upcoming cricket matches to predict and win points!
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="btn-primary inline-flex items-center space-x-2 px-8"
            onClick={() => fetchMatches(tab)}
          >
            <span>Refresh</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}