const cloudinary = require("../config/cloudinary");
const fs = require("fs");
const path = require("path");

const Blog = require("../models/Blog");

// =======================
// Get All Blogs
// =======================
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email")
      .populate("comments.user", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get Single Blog
// =======================
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate("author", "name email")
      .populate("comments.user", "name");

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    // Increase views
    blog.views += 1;
    await blog.save();

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get My Blogs
// =======================
exports.getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({
      author: req.user.id,
    })
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Create Blog
// =======================
exports.createBlog = async (req, res) => {
  try {
    let imageUrl = "";
    const path = require("path");

console.log("========== FILE ==========");
console.dir(req.file, { depth: null });

if (req.file) {
  console.log("File Exists:", fs.existsSync(req.file.path));
  console.log("Absolute Path:", path.resolve(req.file.path));

  const result = await cloudinary.uploader.upload(
    path.resolve(req.file.path),
    {
      folder: "mern-blog",
    }
  );

  console.log("Cloudinary Upload Success:");
  console.dir(result, { depth: null });

  imageUrl = result.secure_url;

  fs.unlinkSync(req.file.path);
}
    // Upload image to Cloudinary
    if (req.file) {
      // Upload image to Cloudinary
if (req.file) {

  const result = await cloudinary.uploader.upload(
    path.resolve(req.file.path),
    {
      folder: "mern-blog",
      resource_type: "image",
      overwrite: true,
      unique_filename: true,
    }
  );

  console.log("Cloudinary Upload Success:");
  console.dir(result, { depth: null });

  imageUrl = result.secure_url;

  fs.unlinkSync(req.file.path);
}
      // Delete local file after upload
      fs.unlinkSync(req.file.path);
    }

    const { title, content, category, tags } = req.body;

    const blog = await Blog.create({
      title,
      content,
      category,
      tags: tags
        ? tags.split(",").map((tag) => tag.trim())
        : [],
      image: imageUrl,
      author: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Blog Created Successfully",
      blog,
    });

  } catch (err) {
  console.log("========== FULL CLOUDINARY ERROR ==========");

  console.log("Name:", err.name);
  console.log("Message:", err.message);
  console.log("HTTP Code:", err.http_code);

  if (err.response) {
    console.log("Response:");
    console.dir(err.response, { depth: null });
  }

  if (err.error) {
    console.log("Error:");
    console.dir(err.error, { depth: null });
  }

  console.dir(err, { depth: null });

  res.status(500).json({
    success: false,
    message: err.message,
  });
}
};
// =======================
// Update Blog
// =======================
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.category = req.body.category || blog.category;

    if (req.body.tags) {
      blog.tags = req.body.tags
        .split(",")
        .map((tag) => tag.trim());
    }

  if (req.file) {

  const result = await cloudinary.uploader.upload(req.file.path, {
    folder: "mern-blog",
  });

  blog.image = result.secure_url;

  fs.unlinkSync(req.file.path);

}

    const updatedBlog = await blog.save();

    res.status(200).json({
      message: "Blog Updated Successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Delete Blog
// =======================
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    await blog.deleteOne();

    res.status(200).json({
      message: "Blog Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Like Blog
// =======================
exports.likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const alreadyLiked = blog.likes.includes(req.user.id);

    if (alreadyLiked) {
      blog.likes = blog.likes.filter(
        (id) => id.toString() !== req.user.id
      );
    } else {
      blog.likes.push(req.user.id);
    }

    await blog.save();

    res.status(200).json({
      message: alreadyLiked ? "Blog Unliked" : "Blog Liked",
      likes: blog.likes.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Bookmark Blog
// =======================
exports.bookmarkBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const alreadyBookmarked = blog.bookmarks.includes(req.user.id);

    if (alreadyBookmarked) {
      blog.bookmarks = blog.bookmarks.filter(
        (id) => id.toString() !== req.user.id
      );
    } else {
      blog.bookmarks.push(req.user.id);
    }

    await blog.save();

    res.status(200).json({
      message: alreadyBookmarked
        ? "Bookmark Removed"
        : "Blog Bookmarked",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get Bookmarked Blogs
// =======================
exports.getBookmarkedBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({
      bookmarks: req.user.id,
    })
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(blogs);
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
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    blog.comments.push({
      user: req.user.id,
      text: req.body.text,
    });

    await blog.save();

    const updatedBlog = await Blog.findById(req.params.id)
      .populate("author", "name email")
      .populate("comments.user", "name");

    res.status(200).json(updatedBlog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Dashboard Stats
// =======================
exports.getDashboardStats = async (req, res) => {
  try {
    const blogs = await Blog.find({
      author: req.user.id,
    });

    let totalLikes = 0;
    let totalComments = 0;
    let totalViews = 0;

    const monthlyPosts = {};

    blogs.forEach((blog) => {
      totalLikes += blog.likes.length;
      totalComments += blog.comments.length;
      totalViews += blog.views || 0;

      const month = new Date(blog.createdAt).toLocaleString("default", {
        month: "short",
      });

      monthlyPosts[month] = (monthlyPosts[month] || 0) + 1;
    });

    res.json({
      totalPosts: blogs.length,
      totalLikes,
      totalComments,
      totalViews,
      monthlyPosts,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};



exports.getTrendingBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email")
      .sort({ views: -1 })
      .limit(5);

    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};