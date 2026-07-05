const express = require("express");
const router = express.Router();

const {
  getBlogs,
  getBlogById,
  getMyBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  likeBlog,
  bookmarkBlog,
  getBookmarkedBlogs,
  addComment,
  getDashboardStats,
  getTrendingBlogs,
} = require("../controllers/blogController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// =======================
// Public Routes
// =======================

router.get("/", getBlogs);
router.get("/trending", getTrendingBlogs);

// =======================
// Protected Routes
// =======================

router.get("/myblogs", protect, getMyBlogs);
router.get("/bookmarks", protect, getBookmarkedBlogs);
router.get("/dashboard", protect, getDashboardStats);

router.post("/", protect, upload.single("image"), createBlog);

router.put("/:id", protect, upload.single("image"), updateBlog);

router.delete("/:id", protect, deleteBlog);

router.put("/:id/like", protect, likeBlog);

router.put("/:id/bookmark", protect, bookmarkBlog);

router.post("/:id/comment", protect, addComment);

// =======================
// Dynamic Route LAST
// =======================

router.get("/:id", getBlogById);

module.exports = router;