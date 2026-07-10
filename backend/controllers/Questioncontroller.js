// controllers/questionController.js
const Question = require('../models/Question');
const Answer = require('../models/Answer');

// Small helper to truncate stored HTML for the list view (Screen 1 shows
// a truncated description, full HTML is only needed on Screen 3).
const truncateHtml = (html, maxLen = 200) => {
  const plain = html.replace(/<[^>]*>/g, ''); // strip tags for a clean preview
  return plain.length > maxLen ? `${plain.slice(0, maxLen)}...` : plain;
};

// @route   GET /api/questions
// @query   page, limit, filter (newest|unanswered), search, tag
// @access  Public (guests can view)
const getQuestions = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);
    const skip = (page - 1) * limit;

    const { filter, search, tag } = req.query;

    const query = {};

    if (tag) {
      query.tags = tag;
    }

    if (search) {
      // Uses the text index defined on Question.title
      query.$text = { $search: search };
    }

    if (filter === 'unanswered') {
      query.answerCount = 0;
    }

    // MEMORY OPTIMIZATION: .skip()/.limit() cursor-style pagination keeps
    // us from ever loading the entire questions collection into RAM --
    // each request only pulls back `limit` documents from Mongo.
    let cursor = Question.find(query)
      .select('title description tags author upvotes downvotes answerCount acceptedAnswer createdAt')
      .populate('author', 'username avatar') // PROJECTION: only username/avatar, never password/email
      .skip(skip)
      .limit(limit);

    cursor =
      filter === 'newest' || !filter
        ? cursor.sort({ createdAt: -1 })
        : cursor.sort({ createdAt: -1 });

    const [questions, totalCount] = await Promise.all([
      cursor.exec(),
      Question.countDocuments(query),
    ]);

    const formatted = questions.map((q) => ({
      id: q._id,
      title: q.title,
      description: truncateHtml(q.description),
      tags: q.tags,
      author: q.author ? { username: q.author.username, avatar: q.author.avatar } : null,
      voteScore: (q.upvotes?.length || 0) - (q.downvotes?.length || 0),
      answerCount: q.answerCount,
      isResolved: !!q.acceptedAnswer,
      createdAt: q.createdAt,
    }));

    return res.status(200).json({
      success: true,
      data: formatted,
      pagination: {
        totalItems: totalCount,
        totalPages: Math.ceil(totalCount / limit) || 1,
        currentPage: page,
        pageSize: limit,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// @route   GET /api/questions/:id
// @access  Public
const getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id).populate(
      'author',
      'username avatar'
    );

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    return res.status(200).json({ success: true, data: question });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// @route   POST /api/questions
// @access  Private
const createQuestion = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    if (!title || !description || !tags || !tags.length) {
      return res.status(400).json({
        success: false,
        message: 'title, description and at least one tag are required',
      });
    }

    const question = await Question.create({
      title,
      description, // raw HTML straight from the rich text editor
      tags,
      author: req.user._id,
    });

    const populated = await question.populate('author', 'username avatar');

    return res.status(201).json({ success: true, data: populated });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// @route   POST /api/questions/:id/vote
// @body    { direction: 'up' | 'down' }
// @access  Private
const voteQuestion = async (req, res) => {
  try {
    const { direction } = req.body;
    if (!['up', 'down'].includes(direction)) {
      return res.status(400).json({ success: false, message: "direction must be 'up' or 'down'" });
    }

    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    const userId = req.user._id.toString();
    const hasUpvoted = question.upvotes.some((id) => id.toString() === userId);
    const hasDownvoted = question.downvotes.some((id) => id.toString() === userId);

    // VOTING LOGIC: add/remove userId from arrays to prevent duplicate votes
    // and to allow "un-voting" by clicking the same arrow twice.
    if (direction === 'up') {
      if (hasUpvoted) {
        question.upvotes.pull(userId); // toggle off
      } else {
        question.upvotes.push(userId);
        if (hasDownvoted) question.downvotes.pull(userId); // switch side
      }
    } else {
      if (hasDownvoted) {
        question.downvotes.pull(userId);
      } else {
        question.downvotes.push(userId);
        if (hasUpvoted) question.upvotes.pull(userId);
      }
    }

    await question.save();

    return res.status(200).json({
      success: true,
      voteScore: question.upvotes.length - question.downvotes.length,
      upvotes: question.upvotes.length,
      downvotes: question.downvotes.length,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// @route   PATCH /api/questions/:id/accept/:answerId
// @access  Private (question owner only)
const acceptAnswer = async (req, res) => {
  try {
    const { id, answerId } = req.params;

    const question = await Question.findById(id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    if (question.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Only the question owner can accept an answer',
      });
    }

    const answer = await Answer.findOne({ _id: answerId, questionId: id });
    if (!answer) {
      return res.status(404).json({ success: false, message: 'Answer not found for this question' });
    }

    // Unmark any previously accepted answer for this question (only one allowed)
    if (question.acceptedAnswer) {
      await Answer.findByIdAndUpdate(question.acceptedAnswer, { isAccepted: false });
    }

    answer.isAccepted = true;
    await answer.save();

    question.acceptedAnswer = answer._id;
    await question.save();

    return res.status(200).json({ success: true, data: answer });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getQuestions,
  getQuestionById,
  createQuestion,
  voteQuestion,
  acceptAnswer,
};