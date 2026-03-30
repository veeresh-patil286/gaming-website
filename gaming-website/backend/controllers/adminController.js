const User = require('../models/User');
const LudoGame = require('../models/LudoGame');
const CricketMatch = require('../models/CricketMatch');
const GameHistory = require('../models/GameHistory');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Admin
const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    
    const query = search 
      ? {
          $or: [
            { username: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } }
          ]
        }
      : {};

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .lean();

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      users,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get game analytics
// @route   GET /api/admin/analytics
// @access  Admin
const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const onlineUsers = await User.countDocuments({ 'profile.isOnline': true });
    const totalGames = await GameHistory.countDocuments();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dailyActiveUsers = await User.countDocuments({
      'recentGames.date': { $gte: today }
    });

    const topGamesToday = await GameHistory.aggregate([
      { $match: { createdAt: { $gte: today } } },
      { $group: { _id: '$gameType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    res.json({
      success: true,
      analytics: {
        totalUsers,
        onlineUsers,
        dailyActiveUsers,
        totalGames,
        topGamesToday,
        avgPoints: await User.aggregate([
          { $group: { _id: null, avg: { $avg: '$points' } } }
        ]),
        serverUptime: process.uptime()
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create cricket match
// @route   POST /api/admin/cricket-match
// @access  Admin
const createCricketMatch = async (req, res) => {
  try {
    const CricketMatch = require('../models/CricketMatch');
    const match = new CricketMatch({
      matchId: CricketMatch.generateMatchId(),
      ...req.body
    });
    
    await match.save();
    
    res.status(201).json({
      success: true,
      message: 'Cricket match created successfully',
      match
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update cricket match result
// @route   PUT /api/admin/cricket-match/:id/settle
// @access  Admin
const settleCricketMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const { winner, margin } = req.body;
    
    const match = await CricketMatch.findById(id);
    if (!match) {
      return res.status(404).json({
        success: false,
        message: 'Match not found'
      });
    }

    // Settle predictions
    await match.settlePredictions(winner === 'team1' ? 'team1' : 'team2');
    
    // Update winner details
    match.winner = {
      name: winner === 'team1' ? match.team1.name : match.team2.name,
      shortName: winner === 'team1' ? match.team1.shortName : match.team2.shortName,
      margin
    };

    await match.save();

    res.json({
      success: true,
      message: 'Match settled successfully',
      match
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete user (soft delete)
// @route   DELETE /api/admin/users/:id
// @access  Admin
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByIdAndUpdate(
      id,
      { 
        $set: { 
          'profile.isBanned': true,
          points: 0 
        } 
      },
      { new: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'User banned successfully',
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getAnalytics,
  createCricketMatch,
  settleCricketMatch,
  deleteUser
};