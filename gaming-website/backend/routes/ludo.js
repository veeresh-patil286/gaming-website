const express = require('express');
const LudoGame = require('../models/LudoGame');
const GameHistory = require('../models/GameHistory');
const { auth } = require('../middleware/auth');
const { validateObjectId } = require('../middleware/auth');

const router = express.Router();

// @desc    Create new Ludo room
// @route   POST /api/ludo/create-room
// @access  Private
router.post('/create-room', auth, async (req, res) => {
  try {
    const { maxPlayers = 4 } = req.body;
    const roomCode = LudoGame.generateRoomCode();
    
    const game = new LudoGame({
      roomCode,
      maxPlayers: Math.min(4, Math.max(2, maxPlayers)),
      createdBy: req.user._id,
      players: [{
        userId: req.user._id,
        username: req.user.username,
        color: 'red'
      }]
    });

    await game.save();

    res.status(201).json({
      success: true,
      roomCode,
      gameUrl: `${process.env.FRONTEND_URL}/ludo/${roomCode}`
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Get Ludo room info
// @route   GET /api/ludo/room/:roomCode
// @access  Public
router.get('/room/:roomCode', async (req, res) => {
  try {
    const game = await LudoGame.findOne({ 
      roomCode: req.params.roomCode.toUpperCase() 
    })
    .populate('players.userId', 'username profile.avatar')
    .lean();

    if (!game) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    res.json({
      success: true,
      game
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Join Ludo room
// @route   POST /api/ludo/room/:roomCode/join
// @access  Private
router.post('/room/:roomCode/join', auth, async (req, res) => {
  try {
    const game = await LudoGame.findOne({ 
      roomCode: req.params.roomCode.toUpperCase() 
    });

    if (!game) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    if (game.status !== 'waiting') {
      return res.status(400).json({
        success: false,
        message: 'Game already started'
      });
    }

    if (game.players.length >= game.maxPlayers) {
      return res.status(400).json({
        success: false,
        message: 'Room is full'
      });
    }

    // Check if user already joined
    const existingPlayer = game.players.find(p => 
      p.userId.toString() === req.user._id.toString()
    );

    if (existingPlayer) {
      return res.status(400).json({
        success: false,
        message: 'You are already in this room'
      });
    }

    // Add player with available color
    const colors = ['red', 'blue', 'green', 'yellow'];
    const usedColors = game.players.map(p => p.color);
    const availableColor = colors.find(color => !usedColors.includes(color));

    game.players.push({
      userId: req.user._id,
      username: req.user.username,
      color: availableColor
    });

    await game.save();

    res.json({
      success: true,
      message: 'Joined room successfully',
      game
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Start Ludo game
// @route   POST /api/ludo/room/:roomCode/start
// @access  Private (Room Creator)
router.post('/room/:roomCode/start', auth, async (req, res) => {
  try {
    const game = await LudoGame.findOne({ 
      roomCode: req.params.roomCode.toUpperCase() 
    });

    if (!game || game.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Only room creator can start the game'
      });
    }

    if (game.players.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Minimum 2 players required'
      });
    }

    game.status = 'started';
    await game.save();

    // Broadcast game start
    const io = req.app.get('io');
    io.to(game.roomCode).emit('game-started', game);

    res.json({
      success: true,
      message: 'Game started successfully',
      game
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;