const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Info
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [20, 'Username cannot exceed 20 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },

  // Gaming Stats
  points: {
    type: Number,
    default: 1000,
    min: 0
  },
  wins: {
    type: Number,
    default: 0
  },
  gamesPlayed: {
    type: Number,
    default: 0
  },
  winRate: {
    type: Number,
    default: 0
  },

  // Referral System
  referralCode: {
    type: String,
    unique: true
  },
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  // Daily Rewards
  dailyBonus: {
    lastClaimed: Date,
    streak: {
      type: Number,
      default: 0
    },
    totalClaimed: {
      type: Number,
      default: 0
    }
  },

  // Profile
  profile: {
    avatar: {
      type: String,
      default: 'default-avatar.png'
    },
    level: {
      type: Number,
      default: 1
    },
    bio: String,
    isOnline: {
      type: Boolean,
      default: false
    }
  },

  // Game History (recent 50 games)
  recentGames: [{
    gameType: String,
    result: String,
    points: Number,
    date: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  
  // Generate referral code if not exists
  if (!this.referralCode) {
    this.referralCode = Math.random().toString(36).substr(2, 9).toUpperCase();
  }
  
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Calculate win rate
userSchema.methods.updateStats = function() {
  this.winRate = this.gamesPlayed > 0 ? (this.wins / this.gamesPlayed) * 100 : 0;
};

// Indexes for performance
userSchema.index({ email: 1 });
userSchema.index({ username: 1 });
userSchema.index({ referralCode: 1 });
userSchema.index({ points: -1 });
userSchema.index({ 'profile.isOnline': 1 });

module.exports = mongoose.model('User', userSchema);