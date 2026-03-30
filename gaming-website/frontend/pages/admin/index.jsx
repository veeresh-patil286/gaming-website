'use client';
import Layout from '../../components/common/Layout';
import { useAuth } from '../../hooks/useAuth';
import { adminAPI } from '../../lib/api';
import { useEffect, useState } from 'react';

export default function Admin() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.profile?.isAdmin) return;
    
    const fetchStats = async () => {
      try {
        const { data } = await adminAPI.analytics();
        setStats(data.analytics);
      } catch (error) {
        console.error('Admin stats error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  if (!user?.profile?.isAdmin) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <h1 className="text-3xl font-bold mb-4">Admin Access Required</h1>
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
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <h1 className="text-4xl font-black text-center bg-gradient-to-r from-gray-900 
                        to-gray-700 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          
          {loading ? (
            <div>Loading admin stats...</div>
          ) : (
            <pre>{JSON.stringify(stats, null, 2)}</pre>
          )}
        </div>
      </div>
    </Layout>
  );
}