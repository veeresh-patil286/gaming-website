'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import LudoGame from '../../components/games/LudoGame';
import { ludoAPI } from '../../lib/api';
import Layout from '../../components/common/Layout';
import toast, { Toaster } from 'react-hot-toast';

export default function LudoRoom() {
  const router = useRouter();
  const { roomCode } = router.query;
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!roomCode) return;

    const fetchGame = async () => {
      try {
        setLoading(true);
        const { data } = await ludoAPI.getRoom(roomCode);
        
        if (data.success) {
          setGame(data.game);
        } else {
          setError('Room not found or expired');
        }
      } catch (err) {
        setError('Failed to load room');
      } finally {
        setLoading(false);
      }
    };

    fetchGame();

    // Refresh every 5 seconds
    const interval = setInterval(fetchGame, 5000);
    return () => clearInterval(interval);
  }, [roomCode]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center p-8">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-orange-400/30 border-t-orange-500 
                      rounded-full shadow-xl"
          />
        </div>
      </Layout>
    );
  }

  if (error || !game) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center p-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md bg-white/70 dark:bg-gray-900/70 
                      backdrop-blur-xl rounded-3xl p-12 border border-gray-200/50 
                      shadow-2xl"
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-gray-400 
                           to-gray-500 rounded-2xl flex items-center justify-center 
                           shadow-xl">
              <Users className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-black mb-4 text-gray-900 dark:text-white">
              Room Not Found
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              The Ludo room "{roomCode}" doesn't exist or has expired.
            </p>
            <div className="space-x-4">
              <button 
                onClick={() => router.push('/ludo')}
                className="btn-primary inline-flex items-center space-x-2 px-8 py-4"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Create New Room</span>
              </button>
            </div>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Toaster position="top-center" />
      <LudoGame initialGame={game} />
    </Layout>
  );
}