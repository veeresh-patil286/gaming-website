const User = require('../models/User');
const LudoGame = require('../models/LudoGame');
const CricketMatch = require('../models/CricketMatch');
const GameHistory = require('../models/GameHistory');

// @desc    Claim daily bonus
// @route   POST /api/games/daily-bonus
// @access  Private
const claimDailyBonus = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastClaim = user.dailyBonus?.lastClaimed;
    if (lastClaim && new Date(lastClaim).setHours(0, 0, 0, 0) === today.getTime()) {
      return res.status(400).json({
        success: false,
        message: 'Daily bonus already claimed today'
      });
    }

    // Calculate bonus (streak bonus)
    const streakBonus = Math.min(user.dailyBonus?.streak || 0, 7) * 20;
    const bonusAmount = 100 + streakBonus;

    // Update user
    user.points += bonusAmount;
    user.dailyBonus = {
      lastClaimed: new Date(),
      streak: lastClaim && new Date(lastClaim).setHours(0, 0, 0, 0) === 
              new Date(today.getTime() - 86400000).setHours(0, 0, 0, 0) 
              ? (user.dailyBonus.streak || 0) + 1 
              : 1,
      totalClaimed: (user.dailyBonus?.totalClaimed || 0) + 1
    };

    await user.save();

    res.json({
      success: true,
      message: `Daily bonus claimed! +${bonusAmount} points`,
      bonus: bonusAmount,
      streak: user.dailyBonus.streak,
      totalPoints: user.points
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get leaderboard
// @route   GET /api/games/leaderboard
// @access  Public
const getLeaderboard = async (req, res) => {
  try {
    const { gameType, limit = 10, page = 1 } = req.query;
    
    const query = gameType === 'ludo' 
      ? { wins: { $gt: 0 } }
      : { points: { $gt: 1000 } };

    const users = await User.find(query)
      .select('username points wins gamesPlayed winRate profile.avatar profile.level')
      .sort({ 
        points: -1,
        wins: -1 
      })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .lean();

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      leaderboard: users,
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

// @desc    Get user game stats
// @route   GET /api/games/stats
// @access  Private
const getUserStats = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('points wins gamesPlayed winRate dailyBonus recentGames')
      .lean();

    res.json({
      success: true,
      stats: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Award points to user
// @route   POST /api/games/award-points
// @access  Private/Admin
const awardPoints = async (req, res) => {
  try {
    const { userId, points, reason } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.points += points;
    user.recentGames.unshift({
      gameType: 'bonus',
      result: 'win',
      points,
      date: new Date()
    });

    // Keep only last 50 games
    if (user.recentGames.length > 50) {
      user.recentGames = user.recentGames.slice(0, 50);
    }

    await user.save();

    res.json({
      success: true,
      message: `Awarded ${points} points to ${user.username}`,
      newBalance: user.points
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  claimDailyBonus,
  getLeaderboard,
  getUserStats,
  awardPoints
};