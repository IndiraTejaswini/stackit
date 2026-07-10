// models/Question.js
const mongoose = require('mongoose');

// ---------------------------------------------------------------------------
// SHARDING NOTE:
// Questions are the highest-write, highest-read collection (every home page
// load hits this). Two viable shard key strategies for production:
//   a) Hashed shard key on `_id` ({ _id: 'hashed' }) -> guarantees even
//      write distribution, avoids monotonically-increasing key "hot shard"
//      problems on inserts. This is the safer default choice.
//   b) Range/hashed shard key on `tags` -> useful IF most reads are
//      tag-scoped ("show me all React questions"), since it co-locates
//      same-tag documents. Riskier because a viral tag can still create a
//      hot shard ("trending topic" problem), so it needs a compound key
//      like { tags: 1, _id: 'hashed' } to spread it back out.
// For an 8-hour hackathon we run a single replica set, but the schema is
// shaped so either strategy could be applied later without data migration.
// ---------------------------------------------------------------------------

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 300,
    },
    // Rich text HTML coming straight from the frontend's WYSIWYG editor.
    // We store it as-is; sanitize on write (see questionController) so
    // stored HTML can be trusted when re-rendered on the frontend.
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    tags: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one tag is required',
      },
      index: true, // EXPLICIT INDEX: high-traffic filter field (tag search/browse)
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true, // EXPLICIT INDEX: "my questions" / author-scoped lookups
    },
    // Rolling-up strategy: store voter IDs directly on the document so we
    // can (a) prevent double voting and (b) compute score without a join.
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
    answerCount: {
      type: Number,
      default: 0, // denormalized counter, kept in sync in answerController
    },
    acceptedAnswer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Answer',
      default: null,
    },
  },
  { timestamps: true }
);

// Compound index to make the default "Newest" home feed sort fast
// (createdAt desc is the most common query pattern on Screen 1).
questionSchema.index({ createdAt: -1 });

// Text index so the Screen 1 search bar can do a real text search on
// title (kept lightweight -- description is HTML so we skip indexing it).
questionSchema.index({ title: 'text' });

// Virtual so controllers can conveniently expose vote score without
// storing yet another field that could drift out of sync.
questionSchema.virtual('voteScore').get(function () {
  return (this.upvotes?.length || 0) - (this.downvotes?.length || 0);
});
questionSchema.set('toJSON', { virtuals: true });
questionSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Question', questionSchema);