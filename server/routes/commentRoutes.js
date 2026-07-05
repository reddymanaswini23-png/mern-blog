const express = require("express");
const router = express.Router();

const {
  getComments,
  addComment,
} = require("../controllers/commentController");

const { protect } = require("../middleware/authMiddleware");

// Get comments
router.get("/:blogId", getComments);

// Add comment
router.post("/:blogId", protect, addComment);

module.exports = router;