const mongoose = require('mongoose');

const cricketMatchSchema = new mongoose.Schema({
  // Match Identification
  matchId: {
    type: String,
    required: [true, 'Match ID is required'],
    unique: true
  },
  title: {
    type: String,
    required: [true, 'Match title is required']
  },
  
  // Teams
  team1: {
    name: {
      type: String,
      required: true
    },
    shortName: String,
    flag: {
      type: String,
      default: '🏏'
    },
    odds: {
      type: Number,
      default: 1.8
    }
  },
  team2: {
    name: {
      type: String,
      required: true
    },
    shortName: String,
    flag: {
      type: String,
      default: '🏏'
    },
    odds: {
      type: Number,
      default: 1.8
    }
  },
  
  // Match Schedule & Status
  date: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['upcoming', 'live', 'completed', 'cancelled'],
    default: 'upcoming'
  },
  actualStartTime: Date,
  actualEndTime: Date,
  
  // Results
  winner: {
    name: String,
    shortName: String,
    margin: String // "by 5 wickets", "by 20 runs", etc.
  },
  tossWinner: String,
  playerOfMatch: String,
  
  // Predictions (Locked before match starts)
  predictions: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    username: String,
    predictedTeam: {
      type: String,
      enum: ['team1', 'team2'],
      required: true
    },
    pointsBet: {
      type: Number,
      required: true,
      min: 10
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    won: {
      type: Boolean,
      default: false
    },
    winnings: {
      type: Number,
      default: 0
    }
  }],
  
  // Stats
  totalPredictions: {
    type: Number,
    default: 0
  },
  team1Predictions: {
    type: Number,
    default: 0
  },
  team2Predictions: {
    type: Number,
    default: 0
  },
  
  // Admin Notes
  notes: String,
  isFeatured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes
cricketMatchSchema.index({ matchId: 1 });
cricketMatchSchema.index({ date: 1 });
cricketMatchSchema.index({ status: 1 });
cricketMatchSchema.index({ 'predictions.userId': 1 });

// Calculate prediction stats
cricketMatchSchema.pre('save', function(next) {
  this.totalPredictions = this.predictions.length;
  this.team1Predictions = this.predictions.filter(p => p.predictedTeam === 'team1').length;
  this.team2Predictions = this.predictions.filter(p => p.predictedTeam === 'team2').length;
  next();
});

// Static method to generate match ID
cricketMatchSchema.statics.generateMatchId = function() {
  return `CRI${Date.now()}${Math.floor(Math.random() * 1000)}`;
};

// Method to settle predictions
cricketMatchSchema.methods.settlePredictions = async function(winnerTeam) {
  for (let prediction of this.predictions) {
    if (prediction.predictedTeam === winnerTeam) {
      const multiplier = winnerTeam === 'team1' ? this.team1.odds : this.team2.odds;
      prediction.won = true;
      prediction.winnings = prediction.pointsBet * multiplier;
      
      // Update user points
      const User = require('./User');
      const user = await User.findById(prediction.userId);
      if (user) {
        user.points += prediction.winnings;
        user.wins += 1;
        user.gamesPlayed += 1;
        await user.save();
      }
    }
  }
  this.status = 'completed';
  await this.save();
};

module.exports = mongoose.model('CricketMatch', cricketMatchSchema);