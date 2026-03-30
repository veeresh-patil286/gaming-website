const express = require('express');
const { 
  register, 
  login, 
  getProfile, 
  logout 
} = require('../controllers/authController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Public Routes
router.post('/register', register);
router.post('/login', login);

// Protected Routes
router.get('/profile', auth, getProfile);
router.post('/logout', auth, logout);

// Health check for auth routes
router.get('/status', (req, res) => {
  res.json({ 
    status: 'Auth routes active',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;