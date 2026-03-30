'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gamepad2, 
  Trophy, 
  Users, 
  Wallet, 
  User, 
  LogOut, 
  Bell, 
  Sun, 
  Moon 
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../hooks/useAuth';
import { useGames } from '../../hooks/useGames';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import toast from 'react-hot-toast';

export default function Layout({ children }) {
  const { user, loading: authLoading } = useAuth();
  const { claimDailyBonus } = useGames();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [dailyBonusAvailable, setDailyBonusAvailable] = useState(false);
  const router = useRouter();

  // Check daily bonus availability
  useEffect(() => {
    if (user) {
      const today = new Date().toDateString();
      const lastClaim = localStorage.getItem('lastBonusClaim');
      setDailyBonusAvailable(lastClaim !== today);
    }
  }, [user]);

  const claimBonus = async () => {
    const result = await claimDailyBonus();
    if (result.success) {
      localStorage.setItem('lastBonusClaim', new Date().toDateString());
      setDailyBonusAvailable(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-gray-900 dark:to-slate-900">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Navbar */}
      <Navbar 
        user={user}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        dailyBonusAvailable={dailyBonusAvailable}
        onClaimBonus={claimBonus}
      />

      <div className="flex">
        {/* Sidebar */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <Sidebar 
                user={user}
                onClose={() => setIsSidebarOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 min-h-screen transition-all duration-300 lg:ml-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={router.route}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Toast Container */}
      <div id="toast-container" />
    </div>
  );
}