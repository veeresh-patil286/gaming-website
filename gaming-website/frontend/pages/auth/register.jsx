'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  UserPlus, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Hash 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/router';
import Button from '../../components/ui/Button';
import Layout from '../../components/common/Layout';
import toast from 'react-hot-toast';

export default function Register() {
  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '', 
    confirmPassword: '',
    referralCode: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    else if (formData.username.length < 3) newErrors.username = 'Minimum 3 characters';
    
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 characters';
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors above');
      return;
    }

    setLoading(true);
    const result = await register({
      username: formData.username.trim(),
      email: formData.email.trim(),
      password: formData.password,
      referralCode: formData.referralCode.trim() || undefined
    });
    setLoading(false);
    
    if (result.success) {
      toast.success('Account created! Welcome to GameZone');
      router.push('/dashboard');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error on change
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="max-w-lg w-full space-y-8 bg-white/80 dark:bg-gray-900/80 
                    backdrop-blur-xl rounded-3xl p-10 shadow-2xl border 
                    border-gray-200/50 dark:border-gray-700/50"
        >
          {/* Logo */}
          <div className="mx-auto flex items-center justify-center w-24 h-24 
                         bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl 
                         shadow-xl mb-8">
            <UserPlus className="w-12 h-12 text-white" />
          </div>

          <div>
            <h2 className="mt-6 text-center text-3xl font-black mb-2 bg-gradient-to-r 
                          from-gray-900 to-gray-700 dark:from-white bg-clip-text 
                          text-transparent">
              Join GameZone
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
              Create your account and start winning points today!
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-bold text-gray-700 
                                                dark:text-gray-300 mb-2">
                Username
              </label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 
                               text-gray-400 pointer-events-none" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-4 py-4 border-2 rounded-2xl bg-white/50 
                            dark:bg-gray-800/50 backdrop-blur-xl focus:border-emerald-400 
                            focus:ring-4 focus:ring-emerald-500/20 focus:outline-none 
                            transition-all duration-200 text-lg placeholder-gray-500 
                            ${errors.username 
                              ? 'border-red-400 focus:border-red-400 ring-red-400/20' 
                              : 'border-gray-200 dark:border-gray-700'
                            }`}
                  placeholder="Choose a username"
                  maxLength={20}
                />
              </div>
              {errors.username && (
                <p className="mt-2 text-sm text-red-600 flex items-center ml-1">
                  <span className="w-4 h-4 mr-1">⚠️</span>
                  {errors.username}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 
                                               dark:text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 
                               text-gray-400 pointer-events-none" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-4 py-4 border-2 rounded-2xl bg-white/50 
                            dark:bg-gray-800/50 backdrop-blur-xl focus:border-emerald-400 
                            focus:ring-4 focus:ring-emerald-500/20 focus:outline-none 
                            transition-all duration-200 text-lg placeholder-gray-500 
                            ${errors.email 
                              ? 'border-red-400 focus:border-red-400 ring-red-400/20' 
                              : 'border-gray-200 dark:border-gray-700'
                            }`}
                  placeholder="your@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 flex items-center ml-1">
                  <span className="w-4 h-4 mr-1">⚠️</span>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 
                                                dark:text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 
                               text-gray-400 pointer-events-none" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-2xl bg-white/50 
                            dark:bg-gray-800/50 backdrop-blur-xl focus:border-emerald-400 
                            focus:ring-4 focus:ring-emerald-500/20 focus:outline-none 
                            transition-all duration-200 text-lg placeholder-gray-500 
                            ${errors.password 
                              ? 'border-red-400 focus:border-red-400 ring-red-400/20' 
                              : 'border-gray-200 dark:border-gray-700'
                            }`}
                  placeholder="Minimum 6 characters"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 
                           hover:bg-gray-200/50 rounded-xl transition-all"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600 flex items-center ml-1">
                  <span className="w-4 h-4 mr-1">⚠️</span>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-bold 
                                                       text-gray-700 dark:text-gray-300 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 
                               text-gray-400 pointer-events-none" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-2xl bg-white/50 
                            dark:bg-gray-800/50 backdrop-blur-xl focus:border-emerald-400 
                            focus:ring-4 focus:ring-emerald-500/20 focus:outline-none 
                            transition-all duration-200 text-lg placeholder-gray-500 
                            ${errors.confirmPassword 
                              ? 'border-red-400 focus:border-red-400 ring-red-400/20' 
                              : 'border-gray-200 dark:border-gray-700'
                            }`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 
                           hover:bg-gray-200/50 rounded-xl transition-all"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-600 flex items-center ml-1">
                  <span className="w-4 h-4 mr-1">⚠️</span>
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Referral Code (Optional) */}
            <div>
              <label htmlFor="referralCode" className="block text-sm font-bold 
                                                      text-gray-700 dark:text-gray-300 mb-2">
                Referral Code (Optional)
              </label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 
                               text-gray-400 pointer-events-none" />
                <input
                  id="referralCode"
                  name="referralCode"
                  type="text"
                  value={formData.referralCode}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-4 border-2 rounded-2xl bg-white/50 
                            dark:bg-gray-800/50 backdrop-blur-xl border-gray-200 
                            dark:border-gray-700 focus:border-emerald-400 
                            focus:ring-4 focus:ring-emerald-500/20 focus:outline-none 
                            transition-all duration-200 text-lg placeholder-gray-500 
                            uppercase tracking-wider font-mono"
                  placeholder="Enter referral code"
                  maxLength={8}
                />
              </div>
              <p className="mt-2 text-xs text-gray-500 italic">
                Get 150 bonus points if valid!
              </p>
            </div>

            {/* Submit */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button 
                type="submit" 
                size="lg" 
                className="w-full h-14 text-lg"
                loading={loading}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </motion.div>

            {/* Login Link */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-center">
                <Link href="/auth/login" className="text-sm text-emerald-600 
                                                      hover:text-emerald-700 font-semibold 
                                                      hover:underline transition-all flex 
                                                      items-center justify-center space-x-1 
                                                      mx-auto max-w-max">
                  <ArrowRight className="w-4 h-4" />
                  <span>Already have an account? Sign In</span>
                </Link>
              </div>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </Layout>
  );
}