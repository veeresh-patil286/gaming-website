'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  UserPlus,
  ArrowRight 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/router';
import Button from '../../components/ui/Button';
import Layout from '../../components/common/Layout';
import toast from 'react-hot-toast';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    const result = await login(formData.email, formData.password);
    setLoading(false);
    
    if (result.success) {
      toast.success('Welcome back!');
      router.push('/dashboard');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="max-w-md w-full space-y-8 bg-white/80 dark:bg-gray-900/80 
                    backdrop-blur-xl rounded-3xl p-10 shadow-2xl border 
                    border-gray-200/50 dark:border-gray-700/50"
        >
          {/* Logo */}
          <div className="mx-auto flex items-center justify-center w-24 h-24 
                         bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl 
                         shadow-xl mb-8">
            <Gamepad2 className="w-12 h-12 text-white" />
          </div>

          <div>
            <h2 className="mt-6 text-center text-3xl font-black mb-2 bg-gradient-to-r 
                          from-gray-900 to-gray-700 dark:from-white bg-clip-text 
                          text-transparent">
              Welcome Back
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
              Sign in to continue your gaming journey
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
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
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-4 py-4 border-2 rounded-2xl bg-white/50 
                            dark:bg-gray-800/50 backdrop-blur-xl focus:border-blue-400 
                            focus:ring-4 focus:ring-blue-500/20 focus:outline-none 
                            transition-all duration-200 text-lg placeholder-gray-500 
                            ${errors.email ? 'border-red-400 focus:border-red-400 ring-red-400/20' : 'border-gray-200 dark:border-gray-700'}`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <span className="w-4 h-4 mr-2">⚠️</span>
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
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-2xl bg-white/50 
                            dark:bg-gray-800/50 backdrop-blur-xl focus:border-blue-400 
                            focus:ring-4 focus:ring-blue-500/20 focus:outline-none 
                            transition-all duration-200 text-lg placeholder-gray-500 
                            ${errors.password ? 'border-red-400 focus:border-red-400 ring-red-400/20' : 'border-gray-200 dark:border-gray-700'}`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200/50 
                           rounded-xl transition-all"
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
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <span className="w-4 h-4 mr-2">⚠️</span>
                  {errors.password}
                </p>
              )}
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
                {loading ? 'Signing In...' : 'Sign In'}
              </Button>
            </motion.div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white/80 dark:bg-gray-900/80 text-gray-500 
                               backdrop-blur-xl">
                  Or
                </span>
              </div>
            </div>

            {/* Register Link */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Link href="/auth/register">
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="w-full h-14 text-lg flex items-center justify-center space-x-2"
                >
                  <UserPlus className="w-5 h-5" />
                  <span>Create New Account</span>
                </Button>
              </Link>
            </motion.div>
          </form>

          {/* Forgot Password */}
          <div className="text-center">
            <Link href="/auth/forgot-password" className="text-sm text-blue-600 
                                                      hover:text-blue-700 font-semibold 
                                                      hover:underline transition-all">
              Forgot Password?
            </Link>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}