'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Cricket, 
  TrendingUp, 
  Award, 
  Clock, 
  DollarSign 
} from 'lucide-react';
import { useGames } from '../../hooks/useGames';
import { cricketAPI } from '../../lib/api';
import toast from 'react-hot-toast';

export default function CricketPredictor({ match }) {
  const [predictionTeam, setPredictionTeam] = useState(null);
  const [pointsBet, setPointsBet] = useState(50);
  const [loading, setLoading] = useState(false);
  const { user, makeCricketPrediction } = useGames();

  const team1Percentage = ((match.team1Predictions / match.totalPredictions) * 100).toFixed(1);
  const team2Percentage = ((match.team2Predictions / match.totalPredictions) * 100).toFixed(1);

  const handlePredict = async () => {
    if (!predictionTeam || pointsBet > user.points) {
      toast.error('Select team and enter valid bet');
      return;
    }

    setLoading(true);
    const result = await makeCricketPrediction(match.matchId, predictionTeam, pointsBet);
    setLoading(false);
    
    if (result.success) {
      toast.success('Prediction placed successfully!');
    }
  };

  const getOdds = (team) => {
    return team === 'team1' ? match.team1.odds : match.team2.odds;
  };

  const potentialWinnings = pointsBet * getOdds(predictionTeam);

  const timeLeft = new Date(match.date) - new Date();
  const countdown = Math.max(0, Math.floor(timeLeft / 1000));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl p-8 
                 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl max-w-2xl mx-auto"
    >
      {/* Match Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 mb-4 px-4 py-2 bg-gradient-to-r 
                       from-emerald-500 to-green-600 text-white rounded-2xl shadow-lg">
          <Cricket className="w-5 h-5" />
          <span className="font-bold uppercase tracking-wide">{match.title}</span>
        </div>
        
        <div className="flex items-center justify-center space-x-8 mb-6">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-blue-500 
                           to-blue-600 rounded-2xl flex items-center justify-center 
                           shadow-xl mb-2">
              <span className="text-2xl font-bold text-white">{match.team1.flag}</span>
            </div>
            <h3 className="font-bold text-lg">{match.team1.name}</h3>
            <div className="text-sm text-gray-600 flex items-center space-x-1">
              <TrendingUp className="w-4 h-4" />
              <span>{team1Percentage}%</span>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-200 dark:bg-gray-800 rounded-2xl 
                           flex items-center justify-center mb-2 shadow-md">
              <span className="text-2xl font-bold text-gray-600 dark:text-gray-400">VS</span>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-orange-500 
                           to-orange-600 rounded-2xl flex items-center justify-center 
                           shadow-xl mb-2">
              <span className="text-2xl font-bold text-white">{match.team2.flag}</span>
            </div>
            <h3 className="font-bold text-lg">{match.team2.name}</h3>
            <div className="text-sm text-gray-600 flex items-center space-x-1">
              <TrendingUp className="w-4 h-4" />
              <span>{team2Percentage}%</span>
            </div>
          </div>
        </div>

        {/* Countdown */}
        {match.status === 'upcoming' && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r 
                       from-yellow-500 to-orange-500 text-white rounded-2xl font-bold 
                       shadow-xl backdrop-blur-sm"
          >
            <Clock className="w-5 h-5 animate-pulse" />
            <span>
              Starts in {Math.floor(countdown / 3600)}h {Math.floor((countdown % 3600) / 60)}m
            </span>
          </motion.div>
        )}
      </div>

      {/* Prediction Form */}
      {match.status === 'upcoming' && user ? (
        <div className="space-y-6">
          {/* Team Selection */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { team: 'team1', name: match.team1.name, odds: match.team1.odds },
              { team: 'team2', name: match.team2.name, odds: match.team2.odds }
            ].map((teamOption) => (
              <motion.button
                key={teamOption.team}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative p-6 rounded-2xl shadow-xl border-4 transition-all 
                          group ${predictionTeam === teamOption.team 
                            ? 'border-green-400 bg-green-50 shadow-green-500/25 scale-105' 
                            : 'border-gray-200 hover:border-gray-300 hover:shadow-2xl'
                          }`}
                onClick={() => setPredictionTeam(
                  predictionTeam === teamOption.team ? null : teamOption.team
                )}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-green-400 
                               to-emerald-500 rounded-3xl blur opacity-75 group-hover:opacity-100 
                               transition duration-1000 group-hover:duration-200 animate-tilt" />
                
                <div className="relative flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 
                                rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-xl font-bold text-white">
                      {teamOption.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg">{teamOption.name}</h4>
                    <div className="flex items-center justify-center space-x-2 mt-1">
                      <DollarSign className="w-4 h-4 text-yellow-400" />
                      <span className="text-2xl font-black text-green-600">
                        {teamOption.odds.toFixed(2)}x
                      </span>
                    </div>
                  </div>
                  
                  {predictionTeam === teamOption.team && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 bg-green-500 rounded-full flex items-center 
                                justify-center shadow-lg"
                    >
                      <Award className="w-3 h-3 text-white" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Bet Amount */}
          {predictionTeam && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 p-6 bg-gradient-to-r from-gray-50 to-blue-50/30 
                        dark:from-gray-900/50 dark:to-blue-900/20 rounded-2xl"
            >
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Bet Amount
              </label>
              
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="10"
                  max={Math.min(user.points, 1000)}
                  value={pointsBet}
                  onChange={(e) => setPointsBet(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer 
                            accent-blue-500 hover:accent-blue-600"
                />
                <span className="font-mono font-bold text-2xl text-gray-900">
                  {pointsBet.toLocaleString()}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-center p-3 bg-white/50 rounded-xl">
                  <span className="font-bold text-emerald-600">{user.points?.toLocaleString()}</span>
                  <div className="text-xs text-gray-600">Available</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-r from-emerald-500/20 
                               to-green-500/20 border border-emerald-200/50 rounded-xl">
                  <span className="font-bold text-emerald-600">
                    ~${potentialWinnings.toLocaleString()}
                  </span>
                  <div className="text-xs text-emerald-700 font-semibold">Potential Win</div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Predict Button */}
          {predictionTeam && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading || pointsBet > user.points}
              onClick={handlePredict}
              className={`w-full py-4 px-8 rounded-2xl font-bold text-lg shadow-2xl transition-all ${
                loading || pointsBet > user.points
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'btn-primary hover:shadow-glow'
              }`}
            >
              {loading ? (
                <>
                  <span className="animate-spin">⚡</span>
                  <span>Placing...</span>
                </>
              ) : (
                `Predict ${match[predictionTeam].name} (${getOdds(predictionTeam).toFixed(2)}x)`
              )}
            </motion.button>
          )}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          {match.status !== 'upcoming' ? (
            <>
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-2xl flex items-center 
                             justify-center">
                <Award className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Predictions Closed</h3>
              <p className="text-gray-600">Match has already started</p>
            </>
          ) : !user ? (
            <>
              <div className="w-24 h-24 mx-auto mb-6 bg-blue-100 rounded-2xl flex items-center 
                             justify-center">
                <Users className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Login Required</h3>
              <Link href="/auth/login">
                <div className="btn-primary inline-flex items-center space-x-2 mt-4">
                  <span>Login to Predict</span>
                </div>
              </Link>
            </>
          ) : null}
        </motion.div>
      )}
    </motion.div>
  );
}