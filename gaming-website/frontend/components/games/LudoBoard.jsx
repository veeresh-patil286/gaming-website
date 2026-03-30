'use client';
import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dice1, Dice2, Dice3, Dice4, Dice5, Dice6,
  Play, Pause, ChevronRight 
} from 'lucide-react';
import { useSocket } from '../../hooks/useSocket';
import toast from 'react-hot-toast';

const LUDO_COLORS = {
  red: '#ef4444',
  blue: '#3b82f6',
  green: '#10b981',
  yellow: '#f59e0b'
};

const LUDO_POSITIONS = 57; // Standard Ludo board positions

export default function LudoBoard({ game, currentPlayerIndex, onRollDice }) {
  const [diceValue, setDiceValue] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [pieces, setPieces] = useState(game.players.map(() => [0, 0, 0, 0]));
  const [turnTimeLeft, setTurnTimeLeft] = useState(30);
  const { socket, emit } = useSocket(game.roomCode);
  const [canRoll, setCanRoll] = useState(false);

  // Timer
  useEffect(() => {
    let interval;
    if (turnTimeLeft > 0 && canRoll) {
      interval = setInterval(() => {
        setTurnTimeLeft((time) => {
          if (time <= 1) {
            clearInterval(interval);
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [turnTimeLeft, canRoll]);

  // Socket listeners
  useEffect(() => {
    if (!socket) return;

    const handleDiceRolled = (data) => {
      setDiceValue(data.diceValue);
      setRolling(false);
      
      if (data.playerId === socket.id) {
        // My turn - enable moves
        setCanRoll(true);
        setTurnTimeLeft(30);
      }
    };

    const handlePieceMoved = (data) => {
      setPieces(prev => {
        const newPieces = [...prev];
        newPieces[data.playerIndex][data.pieceIndex] = data.newPosition;
        return newPieces;
      });
    };

    socket.on('dice-rolled', handleDiceRolled);
    socket.on('piece-moved', handlePieceMoved);

    return () => {
      socket.off('dice-rolled', handleDiceRolled);
      socket.off('piece-moved', handlePieceMoved);
    };
  }, [socket]);

  const rollDice = useCallback(async () => {
    if (!canRoll || rolling) return;

    setRolling(true);
    setDiceValue(0);
    
    // Simulate roll animation
    const roll = Math.floor(Math.random() * 6) + 1;
    
    setTimeout(() => {
      setDiceValue(roll);
      emit('ludo-roll-dice', { roomCode: game.roomCode, diceValue: roll });
      onRollDice?.(roll);
    }, 1200);
  }, [canRoll, rolling, emit, game.roomCode, onRollDice]);

  const getPiecePosition = (playerIndex, pieceIndex) => {
    const position = pieces[playerIndex][pieceIndex];
    if (position === 0) return null; // In home
    
    // Ludo position calculation logic
    const startPos = playerIndex * 14; // Each player starts at different position
    return (startPos + position - 1) % LUDO_POSITIONS;
  };

  const DiceIcon = ({ value }) => {
    const icons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];
    const Icon = icons[value - 1];
    return <Icon className="w-16 h-16 md:w-20 md:h-20" />;
  };

  return (
    <div className="relative w-full max-w-4xl aspect-square bg-gradient-to-br 
                   from-indigo-100 via-white to-emerald-100 dark:from-gray-800 
                   dark:via-gray-900 dark:to-gray-800 rounded-3xl shadow-2xl 
                   border-4 border-white/50 dark:border-gray-700/50 p-4 md:p-8">
      
      {/* Board Background */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-1 md:gap-2 p-2 md:p-4">
        {/* Simplified Ludo board path */}
        {Array.from({ length: 52 }).map((_, i) => (
          <motion.div
            key={`path-${i}`}
            className="w-full h-full bg-white/70 dark:bg-gray-200/30 
                      rounded-sm shadow border border-white/50"
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>

      {/* Home Bases */}
      {game.players.map((player, playerIndex) => (
        <motion.div
          key={playerIndex}
          className="absolute w-20 h-20 md:w-24 md:h-24 rounded-xl shadow-lg border-4"
          style={{
            top: playerIndex < 2 ? '1rem' : 'auto',
            bottom: playerIndex >= 2 ? '1rem' : 'auto',
            left: playerIndex % 2 === 0 ? '1rem' : 'auto',
            right: playerIndex % 2 === 1 ? '1rem' : 'auto',
            backgroundColor: LUDO_COLORS[player.color]
          }}
          animate={{ 
            scale: currentPlayerIndex === playerIndex ? 1.1 : 1 
          }}
        >
          <div className="flex items-center justify-center h-full">
            <span className="text-white font-bold text-lg md:text-xl font-gaming">
              {player.username.slice(0, 2).toUpperCase()}
            </span>
          </div>
        </motion.div>
      ))}

      {/* Pieces on Board */}
      {game.players.map((player, playerIndex) => 
        player.pieces.map((position, pieceIndex) => {
          if (position === 0) return null;
          
          return (
            <motion.div
              key={`${playerIndex}-${pieceIndex}`}
              className="absolute w-10 h-10 md:w-12 md:h-12 rounded-2xl shadow-lg border-4 border-white/80"
              style={{
                backgroundColor: LUDO_COLORS[player.color],
                left: `${Math.random() * 80}%`, // Simplified positioning
                top: `${Math.random() * 80}%`
              }}
              animate={{
                scale: currentPlayerIndex === playerIndex ? 1.2 : 1,
                rotate: 360
              }}
              transition={{ type: 'spring', stiffness: 300 }}
              whileHover={{ scale: 1.3 }}
            />
          );
        })
      )}

      {/* Dice & Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-4 z-20">
        {/* Dice */}
        <motion.div
          animate={{ 
            rotate: rolling ? [0, 360, 0] : 0,
            scale: rolling ? [1, 1.2, 1] : 1
          }}
          transition={{ 
            rotate: { duration: 1.2 },
            scale: { duration: 0.6 }
          }}
          className="w-20 h-20 md:w-24 md:h-24 bg-white/90 dark:bg-gray-100/90 
                     rounded-2xl shadow-2xl border-4 border-gray-200/50 
                     flex items-center justify-center backdrop-blur-xl cursor-pointer
                     hover:shadow-glow active:scale-95 transition-all"
          onClick={rollDice}
        >
          {diceValue > 0 ? (
            <DiceIcon value={diceValue} />
          ) : (
            <Play className="w-8 h-8 md:w-10 md:h-10 text-gray-500" />
          )}
        </motion.div>

        {/* Turn Timer */}
        <div className="flex items-center space-x-2 bg-white/80 dark:bg-gray-900/80 
                       px-4 py-2 rounded-xl backdrop-blur-xl border">
          <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 
                         rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs font-mono">
              {turnTimeLeft}
            </span>
          </div>
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
            Your Turn
          </span>
        </div>

        {/* Player Indicator */}
        <div className="flex -space-x-2">
          {game.players.map((player, index) => (
            <motion.div
              key={index}
              animate={{ 
                scale: currentPlayerIndex === index ? 1.3 : 1,
                y: currentPlayerIndex === index ? -4 : 0
              }}
              className="w-8 h-8 rounded-full border-3 border-white shadow-lg"
              style={{ backgroundColor: LUDO_COLORS[player.color] }}
            />
          ))}
        </div>
      </div>

      {/* Turn Indicator */}
      <motion.div
        animate={{ opacity: 0.8, scale: 1.1 }}
        className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-500/90 
                   text-white px-4 py-2 rounded-b-2xl shadow-xl font-bold text-sm"
      >
        Turn: Player {currentPlayerIndex + 1}
      </motion.div>
    </div>
  );
}