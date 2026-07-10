// controllers/answerController.js
const Answer = require('../models/Answer');
const Question = require('../models/Question');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { extractMentions } = require('../utils/Mentionparser');

// @route   GET /api/questions/:questionId/answers
// @access  Public
const getAnswersForQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;

    const answers = await Answer.find({ questionId })
      .populate('author', 'username avatar') // PROJECTION: no password/email ever leaves the server
      .sort({ isAccepted: -1, createdAt: 1 }); // accepted answer floats to top

    return res.status(200).json({ success: true, data: answers });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// @route   POST /api/questions/:questionId/answers
// @access  Private
const createAnswer = async (req, res) => {
  try {
    const { questionId } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ success: false, message: 'content is required' });
    }

    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    const answer = await Answer.create({
      questionId,
      content,
      author: req.user._id,
    });

    // Keep the denormalized answerCount on Question in sync so the home
    // feed doesn't need a separate count() query per question.
    question.answerCount += 1;
    await question.save();

    // --- NOTIFICATION: someone answered your question ---------------------
    if (question.author.toString() !== req.user._id.toString()) {
      await Notification.create({
        userId: question.author,
        triggeredBy: req.user._id,
        type: 'answer',
        message: `${req.user.username} answered your question "${question.title}"`,
        question: question._id,
        answer: answer._id,
      });
    }

    // --- @MENTION PARSING ---------------------------------------------------
    // Scan the raw HTML the rich text editor sent us for @username patterns,
    // resolve them to real users, and fire a notification for each match
    // (skipping self-mentions and the question-owner notification above to
    // avoid double-notifying the same event).
    const mentionedUsernames = extractMentions(content);
    if (mentionedUsernames.length > 0) {
      const mentionedUsers = await User.find({
        username: { $in: mentionedUsernames },
      }).select('_id username');

      const mentionNotifications = mentionedUsers
        .filter((u) => u._id.toString() !== req.user._id.toString())
        .map((u) => ({
          userId: u._id,
          triggeredBy: req.user._id,
          type: 'mention',
          message: `${req.user.username} mentioned you in an answer`,
          question: question._id,
          answer: answer._id,
        }));

      if (mentionNotifications.length > 0) {
        await Notification.insertMany(mentionNotifications);
      }
    }

    const populated = await answer.populate('author', 'username avatar');

    return res.status(201).json({ success: true, data: populated });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// @route   POST /api/answers/:id/vote
// @body    { direction: 'up' | 'down' }
// @access  Private
const voteAnswer = async (req, res) => {
  try {
    const { direction } = req.body;
    if (!['up', 'down'].includes(direction)) {
      return res.status(400).json({ success: false, message: "direction must be 'up' or 'down'" });
    }

    const answer = await Answer.findById(req.params.id);
    if (!answer) {
      return res.status(404).json({ success: false, message: 'Answer not found' });
    }

    const userId = req.user._id.toString();
    const hasUpvoted = answer.upvotes.some((id) => id.toString() === userId);
    const hasDownvoted = answer.downvotes.some((id) => id.toString() === userId);

    // Same toggle/prevent-duplicate-vote pattern as questionController.
    if (direction === 'up') {
      if (hasUpvoted) {
        answer.upvotes.pull(userId);
      } else {
        answer.upvotes.push(userId);
        if (hasDownvoted) answer.downvotes.pull(userId);
      }
    } else {
      if (hasDownvoted) {
        answer.downvotes.pull(userId);
      } else {
        answer.downvotes.push(userId);
        if (hasUpvoted) answer.upvotes.pull(userId);
      }
    }

    await answer.save();

    return res.status(200).json({
      success: true,
      voteScore: answer.upvotes.length - answer.downvotes.length,
      upvotes: answer.upvotes.length,
      downvotes: answer.downvotes.length,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAnswersForQuestion, createAnswer, voteAnswer };