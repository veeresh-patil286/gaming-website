const mongoose = require('mongoose');

const gameHistorySchema = new mongoose.Schema({
  // Game Identification
  gameId: {
    type: String,
    required: true,
    unique: true
  },
  gameType: {
    type: String,
    enum: ['ludo', 'cricket-predictor'],
    required: true
  },
  
  // Participants
  players: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    username: {
      type: String,
      required: true
    }
  }],
  
  // Game Details
  roomCode: String, // For Ludo
  matchId: String,  // For Cricket
  
  // Results
  winner: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    username: String
  },
  winnerPoints: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number, // in minutes
    default: 0
  },
  
  // Ludo Specific
  ludoDetails: {
    diceRolls: {
      type: Number,
      default: 0
    },
    totalMoves: {
      type: Number,
      default: 0
    }
  },
  
  // Cricket Specific
  cricketDetails: {
    predictedTeam: String,
    pointsBet: Number,
    odds: Number,
    multiplier: Number
  },
  
  // Points Distribution
  pointsEarned: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    points: Number,
    reason: String // "win", "2nd place", "participation", etc.
  }],
  
  // Game Summary
  summary: String,
  replayData: mongoose.Schema.Types.Mixed, // Store game moves/replay
  
  // Ratings & Feedback
  avgRating: {
    type: Number,
    default: 0
  },
  ratings: [{
    userId: mongoose.Schema.Types.ObjectId,
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String
  }]
}, {
  timestamps: true
});

// Indexes for fast queries
gameHistorySchema.index({ gameId: 1 });
gameHistorySchema.index({ gameType: 1 });
gameHistorySchema.index({ 'players.userId': 1 });
gameHistorySchema.index({ winner: 1 });
gameHistorySchema.index({ createdAt: -1 });

// Static method to create game history
gameHistorySchema.statics.createFromLudo = async function(ludoGame) {
  const gameId = `LU${Date.now()}`;
  
  return new this({
    gameId,
    gameType: 'ludo',
    players: ludoGame.players,
    roomCode: ludoGame.roomCode,
    winner: ludoGame.winner,
    duration: Math.round((new Date() - ludoGame.createdAt) / (1000 * 60)),
    ludoDetails: {
      diceRolls: ludoGame.moveHistory.length,
      totalMoves: ludoGame.moveHistory.length
    }
  });
};

gameHistorySchema.statics.createFromCricket = async function(cricketMatch, userId) {
  const gameId = `CRI${Date.now()}`;
  
  const prediction = cricketMatch.predictions.find(p => p.userId.toString() === userId.toString());
  
  return new this({
    gameId,
    gameType: 'cricket-predictor',
    players: [{ userId, username: prediction.username }],
    matchId: cricketMatch.matchId,
    cricketDetails: {
      predictedTeam: prediction.predictedTeam,
      pointsBet: prediction.pointsBet,
      odds: prediction.predictedTeam === 'team1' ? cricketMatch.team1.odds : cricketMatch.team2.odds
    }
  });
};

// Populate helper
gameHistorySchema.methods.populateGame = async function() {
  return this.populate([
    { path: 'players.userId', select: 'username profile.avatar points' },
    { path: 'winner.userId', select: 'username profile.avatar' },
    { path: 'pointsEarned.userId', select: 'username' }
  ]);
};

module.exports = mongoose.model('GameHistory', gameHistorySchema);