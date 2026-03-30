const mongoose = require('mongoose');

const ludoGameSchema = new mongoose.Schema({
  // Room Information
  roomCode: {
    type: String,
    required: [true, 'Room code is required'],
    unique: true,
    uppercase: true,
    minlength: [4, 'Room code must be at least 4 characters']
  },
  
  // Game Status
  status: {
    type: String,
    enum: ['waiting', 'started', 'paused', 'finished'],
    default: 'waiting'
  },
  
  // Players (Max 4)
  players: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    username: {
      type: String,
      required: true
    },
    color: {
      type: String,
      enum: ['red', 'blue', 'green', 'yellow'],
      required: true
    },
    pieces: {
      type: [Number],
      default: [0, 0, 0, 0] // Position of 4 pieces (0 = home, 1-57 = board, 58+ = safe zone)
    },
    piecesInHome: {
      type: [Boolean],
      default: [true, true, true, true]
    },
    finishedPieces: {
      type: Number,
      default: 0
    },
    isReady: {
      type: Boolean,
      default: false
    }
  }],
  
  // Current Game State
  currentTurn: {
    type: Number,
    default: 0 // Player index
  },
  diceValue: {
    type: Number,
    default: 0
  },
  rollsLeft: {
    type: Number,
    default: 1
  },
  sixCount: {
    type: Number,
    default: 0 // Consecutive sixes
  },
  
  // Game History
  moveHistory: [{
    playerIndex: Number,
    diceValue: Number,
    pieceMoved: Number,
    fromPosition: Number,
    toPosition: Number,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Results
  winner: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    username: String,
    finishTime: Date
  },
  winnerPointsAwarded: {
    type: Number,
    default: 0
  },
  
  // Timers & Settings
  turnTimeLeft: {
    type: Number,
    default: 30 // seconds
  },
  maxPlayers: {
    type: Number,
    default: 4
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes
ludoGameSchema.index({ roomCode: 1 });
ludoGameSchema.index({ status: 1 });
ludoGameSchema.index({ 'players.userId': 1 });

// Validate max players
ludoGameSchema.pre('save', function(next) {
  if (this.players.length > this.maxPlayers) {
    return next(new Error('Maximum players limit exceeded'));
  }
  next();
});

// Static method to generate room code
ludoGameSchema.statics.generateRoomCode = function() {
  return Math.random().toString(36).substr(2, 6).toUpperCase();
};

// Instance method to check if player can roll
ludoGameSchema.methods.canPlayerRoll = function(playerIndex) {
  return this.status === 'started' && 
         this.currentTurn === playerIndex && 
         this.turnTimeLeft > 0;
};

module.exports = mongoose.model('LudoGame', ludoGameSchema);