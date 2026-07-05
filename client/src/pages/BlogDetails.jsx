import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function BlogDetails() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetchBlog();
  }, []);

  const fetchBlog = async () => {
    try {
      const res = await API.get(`/blogs/${id}`);
      setBlog(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // Reading Time
  // ==========================
  const calculateReadingTime = (text) => {
    if (!text) return 1;

    const words = text
      .replace(/<[^>]+>/g, "")
      .trim()
      .split(/\s+/).length;

    return Math.max(1, Math.ceil(words / 200));
  };

  if (!blog) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  // ==========================
  // Share Functions
  // ==========================
  const blogUrl = window.location.href;

  const shareText = `${blog.title} - Check out this amazing blog!`;

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        shareText + " " + blogUrl
      )}`,
      "_blank"
    );
  };

  const shareLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        blogUrl
      )}`,
      "_blank"
    );
  };

  const shareTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}&url=${encodeURIComponent(blogUrl)}`,
      "_blank"
    );
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(blogUrl);
      alert("🔗 Link copied successfully!");
    } catch (error) {
      alert("Failed to copy link.");
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow">

        {/* Blog Image */}

        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="card-img-top"
            style={{
              maxHeight: "450px",
              objectFit: "cover",
            }}
          />
        )}

        <div className="card-body">

          <h1>{blog.title}</h1>

          <p className="text-muted">
            👤 <strong>{blog.author?.name}</strong>
          </p>

          <p className="text-muted">
            📧 {blog.author?.email}
          </p>

          <p className="text-muted">
            📅 {new Date(blog.createdAt).toLocaleDateString()}
          </p>

          <p className="text-muted">
            👁️ {blog.views || 0} Views
          </p>

          <p className="text-muted">
            📖 {calculateReadingTime(blog.content)} min read
          </p>

          <hr />

          {/* Blog Content */}

          <div
            dangerouslySetInnerHTML={{
              __html: blog.content,
            }}
          />

          <hr />

          <div className="d-flex justify-content-between">

            <h5>
              ❤️ {blog.likes?.length || 0} Likes
            </h5>

            <h5>
              💬 {blog.comments?.length || 0} Comments
            </h5>

          </div>

          {/* Tags */}

          {blog.tags?.length > 0 && (
            <>
              <hr />

              <div>

                <h5>🏷 Tags</h5>

                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="badge bg-secondary me-2 mb-2"
                  >
                    #{tag}
                  </span>
                ))}

              </div>
            </>
          )}

          {/* Share */}

          <hr />

          <h4>📤 Share this Blog</h4>

          <div className="d-flex flex-wrap gap-2 mt-3">

            <button
              className="btn btn-success"
              onClick={shareWhatsApp}
            >
              🟢 WhatsApp
            </button>

            <button
              className="btn btn-primary"
              onClick={shareLinkedIn}
            >
              💼 LinkedIn
            </button>

            <button
              className="btn btn-dark"
              onClick={shareTwitter}
            >
              ✖ Twitter (X)
            </button>

            <button
              className="btn btn-secondary"
              onClick={copyLink}
            >
              📋 Copy Link
            </button>

          </div>

          {/* Back */}

          <div className="mt-4">

            <Link
              to="/"
              className="btn btn-primary"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BlogDetails;