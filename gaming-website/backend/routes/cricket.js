const express = require('express');
const CricketMatch = require('../models/CricketMatch');
const { auth } = require('../middleware/auth');
const { validateObjectId } = require('../middleware/auth');

const router = express.Router();

// @desc    Get upcoming matches
// @route   GET /api/cricket/upcoming
// @access  Public
router.get('/upcoming', async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const now = new Date();
    
    const matches = await CricketMatch.find({
      status: 'upcoming',
      date: { $gte: now }
    })
    .sort({ date: 1 })
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit))
    .lean();

    const total = await CricketMatch.countDocuments({
      status: 'upcoming',
      date: { $gte: now }
    });

    res.json({
      success: true,
      matches,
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
});

// @desc    Get all matches
// @route   GET /api/cricket
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { status, limit = 20, page = 1 } = req.query;
    const query = status ? { status } : {};
    
    const matches = await CricketMatch.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .lean();

    res.json({
      success: true,
      matches
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Make prediction
// @route   POST /api/cricket/:matchId/predict
// @access  Private
router.post('/:matchId/predict', auth, async (req, res) => {
  try {
    const { matchId } = req.params;
    const { team, pointsBet } = req.body;

    const match = await CricketMatch.findOne({ matchId });
    if (!match) {
      return res.status(404).json({
        success: false,
        message: 'Match not found'
      });
    }

    if (match.status !== 'upcoming') {
      return res.status(400).json({
        success: false,
        message: 'Predictions closed for this match'
      });
    }

    // Check user balance
    if (req.user.points < pointsBet) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient points'
      });
    }

    // Check if already predicted
    const existingPrediction = match.predictions.find(
      p => p.userId.toString() === req.user._id.toString()
    );

    if (existingPrediction) {
      return res.status(400).json({
        success: false,
        message: 'You have already made a prediction for this match'
      });
    }

    // Deduct points
    req.user.points -= pointsBet;
    await req.user.save();

    // Add prediction
    match.predictions.push({
      userId: req.user._id,
      username: req.user.username,
      predictedTeam: team,
      pointsBet
    });

    await match.save();

    res.json({
      success: true,
      message: 'Prediction placed successfully',
      prediction: {
        matchId: match.matchId,
        team,
        pointsBet,
        remainingPoints: req.user.points
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Get user predictions
// @route   GET /api/cricket/my-predictions
// @access  Private
router.get('/my-predictions', auth, async (req, res) => {
  try {
    const predictions = await CricketMatch.find({
      'predictions.userId': req.user._id,
      status: { $ne: 'cancelled' }
    })
    .select('matchId title team1 team2 date status winner predictions')
    .lean();

    // Filter user's predictions
    const userPredictions = predictions.map(match => {
      const prediction = match.predictions.find(p => p.userId.toString() === req.user._id.toString());
      return { match, prediction };
    });

    res.json({
      success: true,
      predictions: userPredictions
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Get single match details
// @route   GET /api/cricket/:matchId
// @access  Public
router.get('/:matchId', async (req, res) => {
  try {
    const match = await CricketMatch.findOne({ matchId: req.params.matchId })
      .populate('predictions.userId', 'username profile.avatar')
      .lean();

    if (!match) {
      return res.status(404).json({
        success: false,
        message: 'Match not found'
      });
    }

    res.json({
      success: true,
      match
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;