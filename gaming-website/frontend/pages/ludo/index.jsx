'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Users, 
  Share2, 
  Copy, 
  ChevronRight 
} from 'lucide-react';
import { useRouter } from 'next/router';
import { useGames } from '../../hooks/useGames';
import { ludoAPI } from '../../lib/api';
import Layout from '../../components/common/Layout';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';

export default function LudoHome() {
  const router = useRouter();
  const { createLudoRoom } = useGames();
  const [loading, setLoading] = useState(false);
  const [roomCode, setRoomCode] = useState('');
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [joinLoading, setJoinLoading] = useState(false);

  const handleCreateRoom = async () => {
    setLoading(true);
    try {
      const result = await createLudoRoom(4);
      if (result.success) {
        setRoomCode(result.roomCode);
        setShowRoomModal(true);
        toast.success('Room created successfully!');
      }
    } catch (error) {
      toast.error('Failed to create room');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async () => {
    if (!roomCode.trim()) {
      toast.error('Enter room code');
      return;
    }

    setJoinLoading(true);
    try {
      const { data } = await ludoAPI.getRoom(roomCode.toUpperCase());
      if (data.success) {
        router.push(`/ludo/${roomCode.toUpperCase()}`);
      } else {
        toast.error('Room not found');
      }
    } catch (error) {
      toast.error('Invalid room code');
    } finally {
      setJoinLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Hero */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-3 px-6 py-4 mb-8 
                           bg-gradient-to-r from-orange-500 to-red-500 text-white 
                           rounded-3xl shadow-2xl backdrop-blur-xl border 
                           border-orange-300/50 mx-auto max-w-max">
              <Gamepad2 className="w-8 h-8 animate-bounce" />
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-wide">
                Ludo King
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-12 
                         max-w-2xl mx-auto leading-relaxed">
              Challenge your friends or play with random opponents. 
              First to get all pieces home wins!
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-8 mb-20 max-w-3xl mx-auto"
          >
            {/* Create Room */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="game-card p-12 text-center group"
            >
              <div className="w-28 h-28 mx-auto mb-8 bg-gradient-to-br from-orange-400 
                             to-red-500 rounded-3xl flex items-center justify-center shadow-2xl 
                             group-hover:scale-110 transition-all duration-500 animate-pulse-glow">
                <Users className="w-14 h-14 text-white" />
              </div>
              <h3 className="text-3xl font-black mb-6 bg-gradient-to-r from-orange-600 
                            to-red-600 bg-clip-text text-transparent">
                Create Room
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                Generate a private room code and invite your friends to play together
              </p>
              <Button 
                size="lg" 
                className="w-full"
                loading={loading}
                onClick={handleCreateRoom}
              >
                Create Private Room
              </Button>
            </motion.div>

            {/* Join Room */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="game-card p-12 text-center group relative"
            >
              <div className="w-28 h-28 mx-auto mb-8 bg-gradient-to-br from-blue-400 
                             to-indigo-500 rounded-3xl flex items-center justify-center 
                             shadow-2xl group-hover:scale-110 transition-all duration-500">
                <ChevronRight className="w-14 h-14 text-white animate-pulse" />
              </div>
              <h3 className="text-3xl font-black mb-6 bg-gradient-to-r from-blue-600 
                            to-indigo-600 bg-clip-text text-transparent">
                Join Room
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                Enter room code shared by your friends to join their game
              </p>
              
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                    placeholder="Enter Room Code"
                    className="w-full px-5 py-4 bg-white/50 dark:bg-gray-800/50 
                              backdrop-blur-xl border-2 border-gray-200/50 
                              dark:border-gray-700/50 rounded-2xl text-lg font-mono 
                              tracking-widest text-center uppercase focus:border-blue-400 
                              focus:outline-none focus:ring-4 focus:ring-blue-500/20 
                              transition-all placeholder-gray-500"
                    maxLength={8}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Copy 
                      className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700 
                                transition-colors"
                      onClick={() => {
                        navigator.clipboard.writeText(roomCode);
                        toast.success('Code copied!');
                      }}
                    />
                  </div>
                </div>
                
                <Button 
                  size="lg"
                  className="w-full"
                  loading={joinLoading}
                  onClick={handleJoinRoom}
                  disabled={!roomCode.trim()}
                >
                  Join Room
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* How to Play */}
          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-black text-center mb-16 
                          bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white 
                          bg-clip-text text-transparent">
              How to Play
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    🎲 Roll & Move
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    Roll the dice to move your pieces. Get 6 to bring pieces out of home base.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    🏠 Reach Home
                  </h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    First player to get all 4 pieces home wins! Cut opponents to send them back.
                  </p>
                </div>
                
                <div className="pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
                  <Button variant="secondary" size="lg" className="w-full md:w-auto">
                    Watch Tutorial
                  </Button>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="w-full aspect-video bg-gradient-to-br from-orange-100 
                               to-red-100 dark:from-gray-800 dark:to-gray-900 rounded-3xl 
                               p-8 md:p-12 shadow-2xl border-4 border-white/50 
                               flex items-center justify-center">
                  <div className="text-center">
                    <Gamepad2 className="w-24 h-24 mx-auto mb-6 text-orange-500 
                                        animate-pulse drop-shadow-2xl" />
                    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl 
                                   rounded-2xl p-8 shadow-xl border">
                      <h4 className="font-black text-2xl mb-4 bg-gradient-to-r 
                                    from-orange-600 to-red-600 bg-clip-text text-transparent">
                        Ready to Play?
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300 mb-6">
                        Create or join a room and start the fun!
                      </p>
                      <Button size="lg" className="w-full">Get Started</Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>
        </div>
      </div>

      {/* Room Modal */}
      <Modal isOpen={showRoomModal} onClose={() => setShowRoomModal(false)} size="sm">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-400 
                         to-green-500 rounded-2xl flex items-center justify-center shadow-2xl">
            <Users className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-black mb-4 text-gray-900">Room Created!</h2>
          <p className="text-gray-700 mb-8">Share this code with your friends:</p>
          
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 
                         dark:to-gray-700 rounded-2xl p-6 mb-8 backdrop-blur-xl border">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="font-mono font-black text-3xl tracking-widest bg-gradient-to-r 
                             from-emerald-600 to-green-600 bg-clip-text text-transparent 
                             shadow-lg px-4 py-2">
                {roomCode}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                variant="secondary"
                onClick={() => {
                  navigator.clipboard.writeText(roomCode);
                  toast.success('Room code copied!');
                }}
                className="flex-1"
              >
                Copy Code
              </Button>
              <Button 
                onClick={() => router.push(`/ludo/${roomCode}`)}
                className="flex-1"
              >
                Go to Room
              </Button>
            </div>
          </div>
          
          <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
            <p>Room expires after 24 hours of inactivity</p>
            <p>Max 4 players per room</p>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}