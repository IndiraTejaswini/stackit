// models/Answer.js
const mongoose = require('mongoose');

// ---------------------------------------------------------------------------
// SHARDING NOTE:
// Answers are sharded by `questionId` (e.g. { questionId: 'hashed' } or a
// compound { questionId: 1, _id: 1 }). Rationale: almost every read of
// answers is "give me all answers for question X" (Screen 3 detail page).
// Sharding by questionId co-locates all of a question's answers on the same
// shard/chunk, turning that read into a single-shard targeted query instead
// of a cluster-wide scatter-gather -- a big win at scale.
// ---------------------------------------------------------------------------

const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
      index: true, // EXPLICIT INDEX: every detail-page load queries by this
    },
    // Rich text HTML from the same WYSIWYG editor used for questions.
    content: {
      type: String,
      required: [true, 'Answer content is required'],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    // Rolling-up strategy (same pattern as Question): store voter user IDs
    // directly on the doc. This is what prevents a user from voting twice --
    // we check membership in these arrays before applying a vote.
    upvotes: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: [],
    },
    downvotes: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: [],
    },
    isAccepted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Fast "sort answers by score" isn't trivial to index (score is derived),
// but createdAt sort (oldest/newest answer first) is common, so index it.
answerSchema.index({ questionId: 1, createdAt: 1 });

answerSchema.virtual('voteScore').get(function () {
  return (this.upvotes?.length || 0) - (this.downvotes?.length || 0);
});
answerSchema.set('toJSON', { virtuals: true });
answerSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Answer', answerSchema);