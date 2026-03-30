'use client';
import dynamic from 'next/dynamic';
import Layout from '../../components/common/Layout';
import Dashboard from '../../components/dashboard/Dashboard';
import { useAuth } from '../../hooks/useAuth';

const AuthGuard = dynamic(() => Promise.resolve(({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-500 
                           rounded-full animate-spin mx-auto mb-4 shadow-xl"></div>
            <p className="text-xl font-semibold text-gray-700">Loading Dashboard...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center p-8">
          <div className="max-w-md w-full bg-white/70 dark:bg-gray-900/70 
                         backdrop-blur-xl rounded-3xl p-12 shadow-2xl border 
                         border-gray-200/50 dark:border-gray-700/50 text-center">
            <Trophy className="w-24 h-24 mx-auto mb-8 text-gray-400" />
            <h1 className="text-3xl font-black mb-4 text-gray-900 dark:text-white">
              Dashboard Locked
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Please login to access your gaming dashboard, stats, and wallet.
            </p>
            <Link href="/auth/login">
              <Button size="lg" className="w-full">Go to Login</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return children;
}), { ssr: false });

export default function DashboardPage() {
  return (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  );
}