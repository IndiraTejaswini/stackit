// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');

// --- FIXED ROUTE IMPORTS ---
// Removed the spaces and extensions to let Node find them automatically
const authRoutes = require('./routes/Authroutes');
const questionRoutes = require('./routes/Questionroutes');
const answerRoutes = require('./routes/Answerroutes');
const notificationRoutes = require('./routes/Notificationroutes');
// -----------------------------

const app = express();

// ... (keep the rest of your server.js exactly the same below here)

// --- DB -----------------------------------------------------------------
connectDB();

// --- Core middleware ------------------------------------------------------
const allowedOrigins = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : '*',
    credentials: true,
  })
);

// Rich text descriptions can carry embedded base64 images, so raise the
// default body size limit -- otherwise "Ask Question" submissions with an
// inline image will 413 on the very first demo.
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// --- Health check (handy for judges / uptime checks) ----------------------
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'StackIt API is running' });
});

// --- Routes -----------------------------------------------------------
app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/answers', answerRoutes);
app.use('/api/notifications', notificationRoutes);

// --- 404 handler -----------------------------------------------------------
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// --- Global error handler ---------------------------------------------------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`StackIt backend running on port ${PORT}`);
});