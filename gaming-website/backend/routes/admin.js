const express = require('express');
const { 
  getAllUsers, 
  getAnalytics, 
  createCricketMatch, 
  settleCricketMatch, 
  deleteUser 
} = require('../controllers/adminController');
const { adminAuth } = require('../middleware/auth');
const CricketMatch = require('../models/CricketMatch');
const LudoGame = require('../models/LudoGame');

const router = express.Router();

// Apply admin auth to all routes
router.use(adminAuth);

// @desc    Admin dashboard analytics
// @route   GET /api/admin/analytics
router.get('/analytics', getAnalytics);

// @desc    Get all users
// @route   GET /api/admin/users
router.get('/users', getAllUsers);

// @desc    Reset user points
// @route   POST /api/admin/users/:id/reset-points
router.post('/users/:id/reset-points', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { points: 1000 },
      { new: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'User points reset to 1000',
      user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ================= CRICKET MATCH ADMIN =================

// @desc    Create new cricket match
// @route   POST /api/admin/cricket-match
router.post('/cricket-match', createCricketMatch);

// @desc    Get all cricket matches
// @route   GET /api/admin/cricket-matches
router.get('/cricket-matches', async (req, res) => {
  try {
    const { status, limit = 50 } = req.query;
    const query = status ? { status } : {};
    
    const matches = await CricketMatch.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .lean();

    res.json({
      success: true,
      matches
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Update cricket match
// @route   PUT /api/admin/cricket-match/:id
router.put('/cricket-match/:id', async (req, res) => {
  try {
    const match = await CricketMatch.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!match) {
      return res.status(404).json({ success: false, message: 'Match not found' });
    }

    res.json({
      success: true,
      match
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Settle cricket match
// @route   POST /api/admin/cricket-match/:id/settle
router.post('/cricket-match/:id/settle', settleCricketMatch);

// ================= LUDO ROOM ADMIN =================

// @desc    Get active Ludo rooms
// @route   GET /api/admin/ludo-rooms
router.get('/ludo-rooms', async (req, res) => {
  try {
    const rooms = await LudoGame.find({ 
      status: { $in: ['waiting', 'started'] } 
    })
    .populate('players.userId', 'username')
    .sort({ createdAt: -1 })
    .lean();

    res.json({
      success: true,
      rooms
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Force end Ludo game
// @route   POST /api/admin/ludo-room/:roomCode/end
router.post('/ludo-room/:roomCode/end', async (req, res) => {
  try {
    const game = await LudoGame.findOneAndUpdate(
      { roomCode: req.params.roomCode.toUpperCase() },
      { 
        status: 'finished',
        winner: req.body.winner || null
      },
      { new: true }
    );

    if (!game) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    res.json({
      success: true,
      message: 'Game force ended',
      game
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    System status
// @route   GET /api/admin/status
router.get('/status', async (req, res) => {
  try {
    const stats = {
      users: await User.countDocuments(),
      activeLudoRooms: await LudoGame.countDocuments({ status: 'started' }),
      upcomingMatches: await CricketMatch.countDocuments({ status: 'upcoming' }),
      server: {
        uptime: process.uptime(),
        memory: process.memoryUsage()
      }
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;