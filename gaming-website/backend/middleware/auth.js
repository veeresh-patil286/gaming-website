const jwt = require('jsonwebtoken');
const User = require('../models/User');

// JWT Authentication Middleware
const auth = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '') ||
                  req.query.token ||
                  req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user (without password)
    const user = await User.findById(decoded.userId)
      .select('-password')
      .lean();

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found.'
      });
    }

    // Update online status
    user.profile.isOnline = true;
    await User.findByIdAndUpdate(decoded.userId, { 
      'profile.isOnline': true,
      lastSeen: new Date()
    });

    // Attach user to request
    req.user = user;
    req.token = token;

    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    
    res.status(401).json({
      success: false,
      message: 'Invalid token. Please login again.'
    });
  }
};

// Optional Auth (for public routes with user info)
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId).select('-password').lean();
      
      if (user) {
        req.user = user;
      }
    }
    
    next();
  } catch (error) {
    // Ignore invalid tokens for optional auth
    next();
  }
};

// Admin Middleware
const adminAuth = async (req, res, next) => {
  await auth(req, res, async () => {
    // TODO: Add role-based admin check
    if (!req.user.profile.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Admin access required.'
      });
    }
    next();
  });
};

// Validate ObjectId
const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format'
    });
  }
  
  next();
};

module.exports = {
  auth,
  optionalAuth,
  adminAuth,
  validateObjectId
};