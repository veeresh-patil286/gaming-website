const express = require('express');
const { 
  claimDailyBonus, 
  getLeaderboard, 
  getUserStats, 
  awardPoints 
} = require('../controllers/gameController');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Public Routes
router.get('/leaderboard', optionalAuth, getLeaderboard);

// Protected Routes
router.post('/daily-bonus', auth, claimDailyBonus);
router.get('/stats', auth, getUserStats);
router.post('/award-points', auth, awardPoints); // Admin use

// Game Stats Endpoints
router.get('/recent-games', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('recentGames')
      .lean();
    
    res.json({
      success: true,
      recentGames: user.recentGames.slice(0, 10)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Points History
router.get('/points-history', auth, async (req, res) => {
  try {
    // Implementation for points transaction history
    res.json({
      success: true,
      transactions: [] // Placeholder
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;