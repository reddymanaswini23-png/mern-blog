import { useEffect, useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  // Fetch logged-in user's blogs
  const fetchMyBlogs = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const res = await API.get("/blogs/myblogs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs(res.data);
    } catch (error) {
      console.log(error);

      if (error.response?.status === 401) {
        alert("Please login again.");
        navigate("/login");
      }
    }
  };

  // Delete Blog
  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/blogs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog Deleted Successfully!");

      fetchMyBlogs();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">My Blogs</h2>

      <div className="row">

        {blogs.length > 0 ? (
          blogs.map((blog) => (
            <div
              className="col-md-6 col-lg-4 mb-4"
              key={blog._id}
            >
              <div className="card shadow h-100">

                {/* Blog Image */}
                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />
                )}

                <div className="card-body d-flex flex-column">

                  <h4>{blog.title}</h4>

                  <p>
                    {blog.content.substring(0, 120)}...
                  </p>

                  <p className="text-muted">
                    📅{" "}
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </p>

                  <div className="mt-auto">

                    <Link
                      to={`/blog/${blog._id}`}
                      className="btn btn-primary me-2"
                    >
                      Read More
                    </Link>

                    <Link
                      to={`/edit/${blog._id}`}
                      className="btn btn-warning me-2"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger"
                      onClick={() => deleteBlog(blog._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center mt-5">
            <h4>No Blogs Found</h4>
            <Link
              to="/create"
              className="btn btn-success mt-3"
            >
              Create Your First Blog
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default MyBlogs;