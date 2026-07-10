// models/User.js
const mongoose = require('mongoose');

// ---------------------------------------------------------------------------
// SHARDING NOTE:
// Users would be sharded on a hashed `_id` key ({ _id: 'hashed' }).
// This spreads registrations/logins evenly across shards since there's no
// natural "hot" user document the way there can be for trending questions.
// ---------------------------------------------------------------------------

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 30,
      index: true, // frequent lookups for @mention parsing & profile pages
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false, // never returned by default -- see PROJECTION note below
    },
    avatar: {
      type: String,
      default: '', // frontend can fall back to initials if empty
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
  },
  { timestamps: true }
);

// PROJECTION / SECURITY NOTE:
// `password` has `select: false` above, so it is excluded from every query
// by default. Controllers also explicitly `.select('-password')` in a couple
// of places for extra clarity/safety (defense in depth).

module.exports = mongoose.model('User', userSchema);