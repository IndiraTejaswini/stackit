// routes/answerRoutes.js
// Top-level routes for actions on a specific answer by its own ID
// (voting doesn't need the parent questionId in the URL).
const express = require('express');
const router = express.Router();
const { voteAnswer } = require('../controllers/Answercontroller');
const { protect } = require('../middlewares/Authmiddleware');

router.post('/:id/vote', protect, voteAnswer);

module.exports = router;