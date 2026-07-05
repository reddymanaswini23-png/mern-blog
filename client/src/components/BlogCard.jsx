import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2>{blog.title}</h2>

      <p>{blog.content.substring(0, 100)}...</p>

      <p>
        <strong>Author:</strong>{" "}
        {blog.author?.name || "Unknown"}
      </p>

      <Link to={`/blog/${blog._id}`}>Read More</Link>
    </div>
  );
}

export default BlogCard;