'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Menu, 
  X, 
  Gamepad2, 
  Trophy, 
  Wallet, 
  User, 
  LogOut, 
  Star, 
  Bell 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/router';

export default function Navbar({ 
  user, 
  isSidebarOpen, 
  setIsSidebarOpen, 
  dailyBonusAvailable, 
  onClaimBonus 
}) {
  const { logout } = useAuth();
  const router = useRouter();
  const [showProfile, setShowProfile] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl 
                 border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <Link href="/">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 
                             rounded-2xl flex items-center justify-center shadow-xl">
                <Gamepad2 className="w-7 h-7 text-white drop-shadow-lg" />
              </div>
            </Link>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 
                            bg-clip-text text-transparent font-gaming">
                GameZone
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-gaming">
                Play • Win • Repeat
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {user ? (
              <>
                {/* Daily Bonus */}
                {dailyBonusAvailable && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClaimBonus}
                    className="flex items-center space-x-1 px-4 py-2 bg-gradient-to-r 
                               from-emerald-500 to-emerald-600 text-white rounded-xl 
                               font-bold text-sm shadow-lg hover:shadow-xl transition-all"
                  >
                    <Star className="w-4 h-4" />
                    <span>Daily Bonus</span>
                  </motion.button>
                )}

                {/* Points */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-2 p-3 rounded-2xl 
                             bg-gradient-to-r from-emerald-100 to-emerald-200 
                             dark:from-emerald-900/50 dark:to-emerald-800/50 
                             backdrop-blur-xl border border-emerald-200/50"
                >
                  <Wallet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-bold text-lg text-emerald-700 dark:text-emerald-300">
                    {user.points?.toLocaleString() || 0}
                  </span>
                </motion.div>

                {/* Notifications */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="p-2 rounded-xl bg-gray-100/50 dark:bg-gray-800/50 
                             hover:bg-gray-200/50 dark:hover:bg-gray-700/50 
                             transition-all cursor-pointer"
                >
                  <Bell className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </motion.div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setShowProfile(!showProfile)}
                    className="flex items-center space-x-2 p-2 rounded-xl 
                               hover:bg-gray-100/50 dark:hover:bg-gray-800/50 
                               transition-all"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 
                                   rounded-2xl flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-sm hidden sm:block">
                      {user.username}
                    </span>
                  </motion.button>

                  <AnimatePresence>
                    {showProfile && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 
                                   rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700
                                   py-2 z-50"
                      >
                        <Link href="/dashboard/profile">
                          <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 
                                         flex items-center space-x-3 text-sm transition-all">
                            <User className="w-4 h-4" />
                            <span>Profile</span>
                          </div>
                        </Link>
                        <Link href="/dashboard">
                          <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 
                                         flex items-center space-x-3 text-sm transition-all">
                            <Trophy className="w-4 h-4" />
                            <span>Dashboard</span>
                          </div>
                        </Link>
                        <button
                          onClick={logout}
                          className="w-full text-left px-4 py-2 hover:bg-red-50 dark:hover:bg-red-900/50 
                                    flex items-center space-x-3 text-sm text-red-600 dark:text-red-400 
                                    transition-all"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <Link href="/auth/login">
                <div className="btn-primary flex items-center space-x-2">
                  <span>Play Now</span>
                </div>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setIsSidebarOpen(true)}
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}