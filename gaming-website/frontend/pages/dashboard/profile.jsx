'use client';
import Layout from '../../components/common/Layout';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center p-8">
            <h1 className="text-2xl font-bold mb-4">Profile Not Found</h1>
            <Link href="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 
                         to-purple-600 rounded-full flex items-center justify-center 
                         shadow-2xl border-4 border-white">
            <span className="text-4xl font-black text-white">
              {user.username.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-gray-900 
                        to-gray-700 bg-clip-text text-transparent">
            {user.username}
          </h1>
          <p className="text-xl text-gray-600">{user.email}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                         p-8 text-center border border-gray-200/50 shadow-xl">
            <div className="text-3xl font-black text-emerald-600 mb-2">
              {user.points?.toLocaleString()}
            </div>
            <div className="text-sm font-bold text-gray-700 uppercase tracking-wide">
              Points
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                         p-8 text-center border border-gray-200/50 shadow-xl">
            <div className="text-3xl font-black text-blue-600 mb-2">{user.wins}</div>
            <div className="text-sm font-bold text-gray-700 uppercase tracking-wide">
              Wins
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                         p-8 text-center border border-gray-200/50 shadow-xl">
            <div className="text-3xl font-black text-purple-600 mb-2">
              Lv. {user.profile?.level}
            </div>
            <div className="text-sm font-bold text-gray-700 uppercase tracking-wide">
              Level
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                         p-8 text-center border border-gray-200/50 shadow-xl">
            <div className="text-3xl font-black text-orange-600 mb-2">
              {user.referralCode}
            </div>
            <div className="text-sm font-bold text-gray-700 uppercase tracking-wide">
              Referral
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                         p-8 border border-gray-200/50 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Account Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="secondary" className="w-full h-14">
                Edit Profile
              </Button>
              <Button variant="danger" className="w-full h-14" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}