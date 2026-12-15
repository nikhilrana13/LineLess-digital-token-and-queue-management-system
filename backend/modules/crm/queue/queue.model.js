const mongoose = require('mongoose')

const queueSchema = new mongoose.Schema(
  {
    businessId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Business',
      required: true
    },
    queueDate: { type: Date, required: true },
    currentTokenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Token',
      default: null
    },
    issuedTokens: {
      type: Number,
      default: 0,
      min: 0
    },
    nextTokenNumber: {
      type: Number,
      default: 1,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'nextTokenNumber must be an integer'
      }
    },
    totalTokens: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: 'totalTokens must be an integer'
      }
    },
    callVersion: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['running', 'paused', 'closed'],
      default: 'running'
    },
    closedAt: { type: Date, default: null }
  },
  { timestamps: true }
)

// prevent create same queue on sameDate
queueSchema.index({ businessId: 1, queueDate: 1 }, { unique: true })

const Queue = mongoose.model('Queue', queueSchema)
module.exports = Queue
