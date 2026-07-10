// routes/questionRoutes.js
const express = require('express');
const router = express.Router();
const {
  getQuestions,
  getQuestionById,
  createQuestion,
  voteQuestion,
  acceptAnswer,
} = require('../controllers/Questioncontroller');
const {
  getAnswersForQuestion,
  createAnswer,
} = require('../controllers/Answercontroller');
const { protect, optionalAuth } = require('../middlewares/Authmiddleware');

// Guests can view (Screen 1 + Screen 3), so these use optionalAuth
router.get('/', optionalAuth, getQuestions);
router.get('/:id', optionalAuth, getQuestionById);

// Only logged-in users can ask questions / vote / accept answers
router.post('/', protect, createQuestion);
router.post('/:id/vote', protect, voteQuestion);
router.patch('/:id/accept/:answerId', protect, acceptAnswer);

// Nested answer routes -- kept here since they're scoped to a question
router.get('/:questionId/answers', getAnswersForQuestion);
router.post('/:questionId/answers', protect, createAnswer);

module.exports = router;