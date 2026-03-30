'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Play, 
  ChevronLeft, 
  Share2, 
  Copy 
} from 'lucide-react';
import { useRouter } from 'next/router';
import { useSocket } from '../../hooks/useSocket';
import { ludoAPI } from '../../lib/api';
import LudoBoard from './LudoBoard';
import toast from 'react-hot-toast';

export default function LudoGame({ initialGame }) {
  const router = useRouter();
  const { user } = useAuth();
  const [game, setGame] = useState(initialGame);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [gameStatus, setGameStatus] = useState(initialGame.status);
  const [diceValue, setDiceValue] = useState(0);
  const [isCreator, setIsCreator] = useState(false);
  const { socket } = useSocket(game?.roomCode);
  
  const roomCode = router.query.roomCode;

  // Initialize game
  useEffect(() => {
    if (initialGame) {
      setGame(initialGame);
      setIsCreator(initialGame.createdBy === user?._id);
    }
  }, [initialGame, user]);

  // Socket listeners
  useEffect(() => {
    if (!socket) return;

    const handlePlayerJoined = (data) => {
      // Refresh game state
      ludoAPI.getRoom(data.roomCode).then(({ data }) => {
        if (data.success) setGame(data.game);
      });
    };

    const handleGameStarted = (gameData) => {
      setGame(gameData);
      setGameStatus('started');
      toast.success('Game started!');
    };

    socket.on('player-joined', handlePlayerJoined);
    socket.on('game-started', handleGameStarted);

    return () => {
      socket.off('player-joined', handlePlayerJoined);
      socket.off('game-started', handleGameStarted);
    };
  }, [socket]);

  const handleRollDice = (value) => {
    setDiceValue(value);
    // Handle dice roll logic
  };

  const startGame = async () => {
    try {
      const { data } = await ludoAPI.startGame(roomCode);
      if (data.success) {
        setGameStatus('started');
      }
    } catch (error) {
      toast.error('Failed to start game');
    }
  };

  const copyRoomLink = () => {
    const url = `${window.location.origin}/ludo/${roomCode}`;
    navigator.clipboard.writeText(url);
    toast.success('Room link copied!');
  };

  if (!game) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 mx-auto mb-8 bg-gray-100 rounded-2xl flex items-center justify-center">
            <Users className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Room Not Found</h1>
          <p className="text-gray-600 mb-8">The Ludo room you're looking for doesn't exist.</p>
          <Link href="/ludo">
            <div className="btn-primary inline-flex items-center space-x-2">
              <ChevronLeft className="w-4 h-4" />
              <span>Create New Room</span>
            </div>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 
                   dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl sticky top-0 z-40 
                   border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg px-6 py-4"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/ludo">
              <ChevronLeft className="w-6 h-6 text-gray-600 hover:text-gray-900" />
            </Link>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 
                             rounded-xl flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl bg-gradient-to-r from-gray-900 to-gray-700 
                              dark:from-white bg-clip-text text-transparent">
                  Ludo Room: {game.roomCode}
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {game.players.length}/{game.maxPlayers} players
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Copy Room Link */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={copyRoomLink}
              className="flex items-center space-x-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 
                        dark:bg-gray-800 dark:hover:bg-gray-700 rounded-xl text-sm 
                        transition-all border hover:shadow-md"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </motion.button>

            {/* Copy Room Code */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={copyRoomLink}
              className="p-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/50 
                        dark:hover:bg-blue-800/50 rounded-xl text-blue-700 dark:text-blue-300 
                        hover:shadow-md transition-all"
            >
              <Copy className="w-4 h-4" />
            </motion.button>

            {/* Start Game Button */}
            {isCreator && gameStatus === 'waiting' && game.players.length >= 2 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="btn-primary flex items-center space-x-2 px-6"
              >
                <Play className="w-4 h-4" />
                <span>Start Game</span>
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Game Area */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Board */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2"
          >
            <LudoBoard 
              game={game} 
              currentPlayerIndex={currentPlayerIndex}
              onRollDice={handleRollDice}
            />
          </motion.div>

          {/* Players Panel */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="space-y-4"
          >
            <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                           p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
              
              <h3 className="font-bold text-lg mb-6 text-center bg-gradient-to-r 
                            from-gray-900 to-gray-700 dark:from-white bg-clip-text 
                            text-transparent">
                Players
              </h3>
              
              <div className="space-y-3">
                {game.players.map((player, index) => (
                  <motion.div
                    key={player.userId}
                    animate={{ 
                      scale: currentPlayerIndex === index ? 1.05 : 1,
                      y: currentPlayerIndex === index ? -2 : 0
                    }}
                    className={`flex items-center space-x-3 p-4 rounded-2xl border-2 transition-all ${
                      currentPlayerIndex === index
                        ? 'border-blue-400 bg-blue-50/50 shadow-lg'
                        : 'border-gray-200/50 dark:border-gray-700/50 hover:border-gray-300/50'
                    }`}
                  >
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg"
                      style={{ backgroundColor: LUDO_COLORS[player.color] }}
                    >
                      {player.username.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{player.username}</p>
                      <p className="text-xs text-gray-500">Pieces: {player.finishedPieces}/4</p>
                    </div>
                    {currentPlayerIndex === index && (
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}