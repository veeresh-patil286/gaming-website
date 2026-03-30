const LudoGame = require('../models/LudoGame');
const io = require('../server').io; // Import from server.js

class SocketHandler {
  constructor(socketIoInstance) {
    this.io = socketIoInstance;
    this.initHandlers();
  }

  initHandlers() {
    this.io.on('connection', (socket) => {
      console.log('🔌 Socket connected:', socket.id);

      // User Authentication
      socket.on('authenticate', async (token) => {
        try {
          const decoded = jwt.verify(token, process.env.JWT_SECRET);
          socket.userId = decoded.userId;
          socket.join(`user-${socket.userId}`);
        } catch (error) {
          socket.emit('auth-error', { message: 'Invalid token' });
        }
      });

      // ================= LUDO GAME EVENTS =================
      
      // Join/Create Ludo Room
      socket.on('ludo-join-room', async ({ roomCode, playerData }) => {
        try {
          let game = await LudoGame.findOne({ roomCode });
          
          if (!game) {
            // Create new game if room doesn't exist
            game = new LudoGame({
              roomCode,
              players: [playerData],
              createdBy: socket.userId
            });
          } else if (game.players.length < game.maxPlayers) {
            // Add player to existing game
            game.players.push(playerData);
          } else {
            return socket.emit('room-full', { message: 'Room is full' });
          }

          await game.save();
          socket.join(roomCode);
          
          // Broadcast room update
          this.io.to(roomCode).emit('room-updated', game);
          socket.emit('joined-room', game);
          
        } catch (error) {
          socket.emit('error', { message: error.message });
        }
      });

      // Roll Dice
      socket.on('ludo-roll-dice', async ({ roomCode }) => {
        try {
          const game = await LudoGame.findOne({ roomCode });
          if (!game || !game.canPlayerRoll(game.players.findIndex(p => p.userId === socket.userId))) {
            return socket.emit('error', { message: 'Cannot roll dice' });
          }

          // Simulate dice roll (1-6)
          const diceValue = Math.floor(Math.random() * 6) + 1;
          
          game.diceValue = diceValue;
          game.sixCount = diceValue === 6 ? game.sixCount + 1 : 0;
          game.turnTimeLeft = 30;

          await game.save();
          
          // Broadcast dice roll
          this.io.to(roomCode).emit('dice-rolled', {
            diceValue,
            playerId: socket.id,
            sixCount: game.sixCount
          });

        } catch (error) {
          socket.emit('error', { message: error.message });
        }
      });

      // Move Piece
      socket.on('ludo-move-piece', async ({ roomCode, pieceIndex, newPosition }) => {
        try {
          const game = await LudoGame.findOne({ roomCode });
          const playerIndex = game.players.findIndex(p => p.userId === socket.userId);
          
          if (playerIndex !== game.currentTurn) {
            return socket.emit('error', { message: 'Not your turn' });
          }

          // Validate move logic here
          // ... (implement Ludo move validation)

          game.players[playerIndex].pieces[pieceIndex] = newPosition;
          
          // Check win condition
          if (game.players[playerIndex].pieces.every(pos => pos >= 57)) {
            game.status = 'finished';
            game.winner = game.players[playerIndex];
          } else {
            game.currentTurn = (game.currentTurn + 1) % game.players.length;
          }

          await game.save();
          this.io.to(roomCode).emit('piece-moved', {
            playerIndex,
            pieceIndex,
            newPosition,
            currentTurn: game.currentTurn
          });

        } catch (error) {
          socket.emit('error', { message: error.message });
        }
      });

      // ================= CRICKET EVENTS =================
      
      socket.on('cricket-match-update', ({ matchId, update }) => {
        socket.to(`cricket-${matchId}`).emit('match-update', update);
      });

      // ================= DISCONNECT =================
      socket.on('disconnect', () => {
        console.log('🔌 Socket disconnected:', socket.id);
      });
    });
  }

  // Broadcast to specific room
  broadcastToRoom(room, event, data) {
    this.io.to(room).emit(event, data);
  }

  // Send to specific user
  sendToUser(userId, event, data) {
    this.io.to(`user-${userId}`).emit(event, data);
  }
}

module.exports = SocketHandler;