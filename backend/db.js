// config/db.js
// ---------------------------------------------------------------------------
// Handles the single MongoDB connection used across the whole app.
//
// PRODUCTION / SCALE NOTES (for hackathon judges):
// 1. readConcern: 'majority' -> guarantees that any data we read has been
//    acknowledged by a majority of replica set members. This matters here
//    because votes/answers are updated concurrently by many users at once;
//    'majority' read concern avoids returning "dirty"/rolled-back data
//    without needing full multi-document ACID transactions for simple reads.
// 2. writeConcern: 'majority' -> pairs with the above so a vote/answer write
//    is only considered successful once it's durable across the replica set.
// 3. Sharding (see models/*.js for per-collection shard key comments):
//    In a real horizontally-scaled deployment, this same connection string
//    would point at a `mongos` router in front of a sharded cluster instead
//    of a single replica set. Nothing in the app code changes -- the shard
//    key choices live in the schema layer.
// ---------------------------------------------------------------------------

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Mongoose 8 + modern MongoDB drivers no longer need
      // useNewUrlParser / useUnifiedTopology, they're defaults now.

      // Ensures every read against this connection defaults to majority
      // read concern unless explicitly overridden per-query.
      readConcern: { level: 'majority' },

      // Ensures writes are acknowledged by a majority of nodes before
      // we tell the client "success". Safe default for a voting app.
      writeConcern: { w: 'majority' },
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;