import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blogs");
      setBlogs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ======================
  // Like Blog
  // ======================
  const handleLike = async (id) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first!");
        return;
      }

      await API.put(
        `/blogs/${id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchBlogs();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to like blog");
    }
  };

  // ======================
  // Bookmark Blog
  // ======================
  const handleBookmark = async (id) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first!");
        return;
      }

      const res = await API.put(
        `/blogs/${id}/bookmark`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Bookmark Failed");
    }
  };

  // ======================
  // Search Blogs
  // ======================
  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container text-center py-5">
          <h1 className="display-4 fw-bold">📝 MERN Blog</h1>

          <p className="lead">
            Share your knowledge with the world.
          </p>

          <Link
            to="/create"
            className="btn btn-light btn-lg mt-3"
          >
            ✍️ Start Writing
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <div className="container mt-5">
        <div className="row text-center">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4">
              <h2>{blogs.length}</h2>
              <p>Total Blogs</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4">
              <h2>100+</h2>
              <p>Readers</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4">
              <h2>24/7</h2>
              <p>Available</p>
            </div>
          </div>

        </div>
      </div>

      {/* Latest Blogs */}
      <div className="container my-5">

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

          <h2>Latest Blogs</h2>

          <input
            type="text"
            className="form-control"
            style={{ maxWidth: "300px" }}
            placeholder="🔍 Search Blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="row">

          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog) => (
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

                    <span className="badge bg-primary mb-2">
                      Latest
                    </span>

                    <h4>{blog.title}</h4>

                    <p>
                      {blog.content.length > 120
                        ? blog.content.substring(0, 120) + "..."
                        : blog.content}
                    </p>

                    <hr />

                    <p>
                      👤 <strong>{blog.author?.name || "Unknown"}</strong>
                    </p>

                    <p className="text-muted">
                      📅{" "}
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </p>

                    <div className="d-flex justify-content-between">

                      <span className="text-danger">
                        ❤️ {blog.likes?.length || 0}
                      </span>

                      <span className="text-primary">
                        💬 {blog.comments?.length || 0}
                      </span>

                    </div>

                    <div className="mt-auto pt-3">

                      <button
                        className="btn btn-outline-danger w-100 mb-2"
                        onClick={() => handleLike(blog._id)}
                      >
                        ❤️ Like
                      </button>

                      <button
                        className="btn btn-outline-primary w-100 mb-2"
                        onClick={() => handleBookmark(blog._id)}
                      > 

                      <div className="d-flex justify-content-between mt-2">

  <span>❤️ {blog.likes?.length || 0}</span>

  <span>💬 {blog.comments?.length || 0}</span>

  <span>👁️ {blog.views || 0}</span>

</div>
                        🔖 Bookmark
                      </button>

                      <Link
                        to={`/blog/${blog._id}`}
                        className="btn btn-primary w-100"
                      >
                        Read More →
                      </Link>

                    </div>

                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="text-center">
              <h3>No Blogs Found</h3>
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default Home;