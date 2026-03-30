'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Home, 
  Gamepad2, 
  Trophy, 
  Users, 
  Wallet, 
  BarChart3, 
  Settings, 
  Shield 
} from 'lucide-react';
import { useRouter } from 'next/router';

export default function Sidebar({ user, onClose }) {
  const router = useRouter();

  const navItems = [
    { href: '/', icon: Home, label: 'Home', exact: true },
    { href: '/ludo', icon: Gamepad2, label: 'Ludo', exact: false },
    { href: '/cricket', icon: Trophy, label: 'Cricket Predictor', exact: false },
    { href: '/leaderboard', icon: Users, label: 'Leaderboard', exact: true },
    ...(user ? [
      { href: '/dashboard', icon: BarChart3, label: 'Dashboard', exact: true },
      { href: '/wallet', icon: Wallet, label: 'Wallet', exact: true },
      { href: '/profile', icon: Settings, label: 'Profile', exact: true }
    ] : []),
    ...(user?.profile?.isAdmin ? [
      { href: '/admin', icon: Shield, label: 'Admin', exact: true }
    ] : [])
  ];

  return (
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: '280px' }}
      className="fixed left-0 top-0 h-full z-50 bg-white/95 dark:bg-gray-900/95 
                 backdrop-blur-xl shadow-2xl border-r border-gray-200/50 
                 dark:border-gray-700/50 lg:static lg:translate-x-0"
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 
                         rounded-2xl flex items-center justify-center">
            <Gamepad2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 
                          dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
              GameZone
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-gaming">
              Play • Win • Repeat
            </p>
          </div>
        </div>

        {user && (
          <div className="flex items-center space-x-3 p-3 bg-blue-50/50 dark:bg-blue-900/30 
                         rounded-xl border border-blue-200/50 dark:border-blue-800/50">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 
                           rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                {user.username.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm truncate">{user.username}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
                {user.points?.toLocaleString()} pts
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2 overflow-y-auto scrollbar-hide h-[calc(100vh-200px)]">
        {navItems.map((item) => {
          const isActive = router.pathname === item.href || 
                          (router.pathname.startsWith(item.href) && !item.exact);
          
          return (
            <motion.div
              key={item.href}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href={item.href} onClick={onClose}>
                <div className={`flex items-center space-x-3 p-4 rounded-2xl transition-all duration-200 
                               group hover:bg-gray-100/50 dark:hover:bg-gray-800/50 
                               ${isActive 
                                 ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-2 border-blue-200/50 shadow-lg' 
                                 : 'hover:shadow-md'
                               }`}>
                  <item.icon className={`w-6 h-6 ${isActive 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-gray-600 dark:text-gray-400 group-hover:text-blue-500'
                  }`} />
                  <span className={`font-semibold ${isActive 
                    ? 'text-blue-700 dark:text-blue-300 font-bold tracking-wide' 
                    : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {item.label}
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-6 pt-0 border-t border-gray-200/50 
                     dark:border-gray-700/50 bg-gradient-to-t from-white/50 to-transparent 
                     dark:from-gray-900/50">
        <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
          <p>© 2024 GameZone. All rights reserved.</p>
          <p className="font-mono text-xs">v1.0.0</p>
        </div>
      </div>
    </motion.div>
  );
}