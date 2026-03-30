import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Gamepad2, 
  Trophy, 
  Users, 
  Star, 
  Crown,
  Rocket 
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useGames } from '../hooks/useGames';
import Layout from '../components/common/Layout';
import Button from '../components/ui/Button';

export default function Home() {
  const { user, loading } = useAuth();
  const { leaderboard } = useGames();

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-24"
      >
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="inline-block mb-8 p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 
                     rounded-3xl backdrop-blur-xl border border-blue-200/50"
        >
          <Rocket className="w-16 h-16 text-blue-600 mx-auto mb-4 animate-bounce" />
        </motion.div>
        
        <motion.h1 
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r 
                    from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent 
                    leading-tight"
        >
          Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r 
                                   from-orange-500 to-red-500">Gaming</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-12 max-w-3xl mx-auto 
                    leading-relaxed"
        >
          Play Ludo with friends, predict cricket winners, climb leaderboards, 
          and win massive points!
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href={user ? '/ludo' : '/auth/login'}>
            <Button size="xl" className="text-lg">
              🚀 Play Now
            </Button>
          </Link>
          <Link href="/leaderboard">
            <Button variant="secondary" size="xl" className="text-lg">
              🏆 Leaderboard
            </Button>
          </Link>
        </motion.div>
      </motion.section>

      {/* Featured Games */}
      <section className="mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-center mb-20 bg-gradient-to-r 
                    from-gray-900 to-gray-700 dark:from-white bg-clip-text text-transparent"
        >
          Featured Games
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Ludo Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -20, transition: { duration: 0.3 } }}
            className="game-card text-center group"
          >
            <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-orange-400 
                           to-red-500 rounded-3xl flex items-center justify-center shadow-2xl 
                           group-hover:scale-110 transition-all duration-500">
              <Gamepad2 className="w-16 h-16 text-white drop-shadow-2xl animate-spin-slow" />
            </div>
            <h3 className="text-3xl font-black mb-6 bg-gradient-to-r from-orange-600 
                          to-red-600 bg-clip-text text-transparent">
              Ludo King
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Classic multiplayer Ludo with friends. Roll dice, move pieces, 
              and be the first to get all home!
            </p>
            <Link href="/ludo">
              <Button size="lg" className="w-full">Play Ludo</Button>
            </Link>
          </motion.div>

          {/* Cricket Predictor */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -20, transition: { duration: 0.3 } }}
            className="game-card text-center group"
          >
            <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-emerald-400 
                           to-green-500 rounded-3xl flex items-center justify-center shadow-2xl 
                           group-hover:scale-110 transition-all duration-500 animate-pulse-glow">
              <Trophy className="w-16 h-16 text-white drop-shadow-2xl" />
            </div>
            <h3 className="text-3xl font-black mb-6 bg-gradient-to-r from-emerald-600 
                          to-green-600 bg-clip-text text-transparent">
              Cricket Predictor
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Predict match winners before they start. Beat the odds and climb 
              the prediction leaderboard!
            </p>
            <Link href="/cricket">
              <Button size="lg" className="w-full">Predict Now</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Leaderboard Teaser */}
      {leaderboard.length > 0 && (
        <section>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-8 bg-gradient-to-r 
                          from-gray-900 to-gray-700 dark:from-white bg-clip-text 
                          text-transparent">
              Top Players
            </h2>
            <Link href="/leaderboard">
              <Button variant="secondary" size="lg">
                View Full Leaderboard
              </Button>
            </Link>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {leaderboard.slice(0, 3).map((player, index) => (
                <motion.div
                  key={player._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="group relative bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl 
                            rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 
                            shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className={`absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 
                                  bg-gradient-to-br ${index === 0 
                                    ? 'from-yellow-400 to-orange-500' 
                                    : index === 1 
                                      ? 'from-gray-400 to-gray-500' 
                                      : 'from-orange-500 to-orange-400'
                                  } rounded-2xl flex items-center justify-center 
                                  shadow-2xl group-hover:scale-110 transition-all`}>
                    <span className="font-black text-2xl text-white drop-shadow-lg">
                      #{index + 1}
                    </span>
                  </div>
                  
                  <div className="text-center pt-8">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-gray-400 
                                   to-gray-500 rounded-2xl flex items-center justify-center 
                                   shadow-xl group-hover:rotate-12 transition-all">
                      <span className="text-xl font-bold text-white">
                        {player.username.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                    <h4 className="font-bold text-xl mb-2 text-gray-900 dark:text-white 
                                  truncate">{player.username}</h4>
                    <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 
                                  mb-2">
                      {player.points?.toLocaleString()} pts
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Lv. {player.profile?.level}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center py-24"
      >
        <div className="max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r 
                        from-gray-900 to-gray-700 dark:from-white bg-clip-text 
                        text-transparent">
            Ready to Play?
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
            Join thousands of players winning points daily. 
            Create your legacy today!
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
          <Link href={user ? '/ludo' : '/auth/login'}>
            <Button size="xl" className="text-lg px-12">🚀 Start Playing</Button>
          </Link>
          <Link href="/auth/register">
            <Button variant="secondary" size="xl" className="text-lg px-12">
              Create Account
            </Button>
          </Link>
        </div>
      </motion.section>
    </Layout>
  );
}