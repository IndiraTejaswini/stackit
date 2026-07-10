// models/Notification.js
const mongoose = require('mongoose');

// ---------------------------------------------------------------------------
// SHARDING NOTE:
// Notifications are sharded by `userId` (e.g. { userId: 'hashed' }).
// Every read pattern here is "get unread notifications FOR user X", so
// co-locating a user's notifications on one shard avoids a scatter-gather
// across the whole cluster for something as simple as a bell-icon dropdown.
// ---------------------------------------------------------------------------

const notificationSchema = new mongoose.Schema(
  {
    // The user who should SEE this notification (the recipient).
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true, // EXPLICIT INDEX: every bell-icon fetch queries by this
    },
    // The user who triggered it (answered, commented, mentioned).
    triggeredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['answer', 'comment', 'mention'],
      required: true,
    },
    message: {
      type: String,
      required: true, // pre-rendered human-readable text, e.g. "john answered your question"
    },
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true, // lets the frontend deep-link straight to the thread
    },
    answer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Answer',
      default: null,
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true, // EXPLICIT INDEX: unread-count query filters on this
    },
  },
  { timestamps: true }
);

// Compound index: the actual query we run is
// { userId: X, isRead: false } sorted by createdAt desc.
notificationSchema.index({ userId: 1, isRead: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);