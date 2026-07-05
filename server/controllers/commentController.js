const Comment = require("../models/Comment");

// =======================
// Get Comments
// =======================
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      blog: req.params.blogId,
    })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Add Comment
// =======================
exports.addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,
      blog: req.params.blogId,
      user: req.user.id,
    });

    const populatedComment = await comment.populate("user", "name");

    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};