
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Bookmarks() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/blogs/bookmarks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4 text-center">
        🔖 My Bookmarks
      </h2>

      <div className="row">

        {blogs.length > 0 ? (
          blogs.map((blog) => (
            <div
              className="col-md-6 col-lg-4 mb-4"
              key={blog._id}
            >
              <div className="card shadow h-100">

                {blog.image && (
                  <img
                    src={blog.image}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                    alt={blog.title}
                  />
                )}

                <div className="card-body d-flex flex-column">

                  <span className="badge bg-success mb-2">
                    📂 {blog.category}
                  </span>

                  <h4>{blog.title}</h4>

                  <p>
                    {blog.content.substring(0,120)}...
                  </p>

                  <p>
                    👤 {blog.author?.name}
                  </p>

                  <div className="mt-auto">

                    <Link
                      to={`/blog/${blog._id}`}
                      className="btn btn-primary w-100"
                    >
                      Read Blog
                    </Link>

                  </div>

                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="text-center">

            <h3>No Bookmarks Yet</h3>

          </div>
        )}

      </div>

    </div>
  );
}

export default Bookmarks;

