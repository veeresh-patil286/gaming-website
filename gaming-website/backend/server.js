require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);

// Socket.IO Setup
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/out')));
}

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/games', require('./routes/games'));
app.use('/api/ludo', require('./routes/ludo'));
app.use('/api/cricket', require('./routes/cricket'));
app.use('/api/admin', require('./routes/admin'));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Socket.IO - Real-time Events
io.on('connection', (socket) => {
  console.log('👤 Client connected:', socket.id);

  // Ludo Game Events
  socket.on('join-ludo-room', ({ roomCode, playerData }) => {
    socket.join(roomCode);
    socket.to(roomCode).emit('player-joined', { playerId: socket.id, playerData });
    console.log(`🎮 Player ${socket.id} joined Ludo room: ${roomCode}`);
  });

  socket.on('ludo-roll-dice', ({ roomCode, diceValue }) => {
    socket.to(roomCode).emit('dice-rolled', { playerId: socket.id, diceValue });
  });

  socket.on('ludo-move-piece', (data) => {
    socket.to(data.roomCode).emit('piece-moved', data);
  });

  socket.on('ludo-game-won', ({ roomCode, winner }) => {
    socket.to(roomCode).emit('game-won', { winner });
  });

  // Cricket Events
  socket.on('join-cricket-match', ({ matchId }) => {
    socket.join(`cricket-${matchId}`);
  });

  socket.on('disconnect', () => {
    console.log('👤 Client disconnected:', socket.id);
  });
});

// Make io accessible to routers
app.set('io', io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Socket.IO ready on port ${PORT}`);
});