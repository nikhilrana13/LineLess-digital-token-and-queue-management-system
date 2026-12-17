const mongoose = require("mongoose")
const tokenSchema = new mongoose.Schema(
  {
    businessId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
    },
    queueId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Queue",
      required: true,
    },
    tokenNumber: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "tokenNumber must be an integer",
      },
    },
    customerName: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 60,
      trim: true,
    },
    customerPhone: { type: String, required: true, trim: true },
    trackingTokenHash: { type: String },
    source: {
      type: String,
      enum: ["online", "walk_in"],
      default: "online",
    },
    servingAt: { type: Date },
    cancelledAt: { type: Date },
    completedAt: { type: Date },
    skippedAt: { type: Date },
    status: {
      type: String,
      enum: ["waiting", "serving", "completed", "skipped", "cancelled"],
      default: "waiting",
    },
  },
  { timestamps: true },
)
// One token per customer phone number per queue
tokenSchema.index(
  { queueId: 1, customerPhone: 1 },
  { unique: true }
)
// Unique token number per queue
tokenSchema.index(
  { queueId: 1, tokenNumber: 1 },
  { unique: true },
);
// Efficient queue status queries
tokenSchema.index(
  { queueId: 1, status: 1, tokenNumber: 1 }
)
// Enforce uniqueness for provided tracking token hashes (har hash unique hona chahiye).
tokenSchema.index(
  { trackingTokenHash: 1 },
  {
    unique: true,
    partialFilterExpression: {
      trackingTokenHash: { $type: "string" },
    },
  },
)

const Token = mongoose.model("Token", tokenSchema)
module.exports = Token