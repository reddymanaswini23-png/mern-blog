
import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
  const [user, setUser] = useState({});
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const payload = JSON.parse(atob(token.split(".")[1]));

      const blogRes = await API.get("/blogs/myblogs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs(blogRes.data);

      if (blogRes.data.length > 0) {
        setUser(blogRes.data[0].author);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const totalLikes = blogs.reduce(
    (sum, blog) => sum + blog.likes.length,
    0
  );

  const totalComments = blogs.reduce(
    (sum, blog) => sum + blog.comments.length,
    0
  );

  return (
    <div className="container mt-5">

      <div className="card shadow-lg">

        <div className="card-body text-center">

          <img
            src={`https://ui-avatars.com/api/?name=${user.name}&background=0D6EFD&color=fff&size=150`}
            alt="avatar"
            className="rounded-circle mb-3"
          />

          <h2>{user.name}</h2>

          <p>{user.email}</p>

          <hr />

          <div className="row">

            <div className="col-md-4">
              <h3>{blogs.length}</h3>
              <p>Total Blogs</p>
            </div>

            <div className="col-md-4">
              <h3>{totalLikes}</h3>
              <p>Total Likes</p>
            </div>

            <div className="col-md-4">
              <h3>{totalComments}</h3>
              <p>Total Comments</p>
            </div>

          </div>

        </div>

      </div>

      <div className="card shadow mt-5">

        <div className="card-header">
          <h4>Recent Blogs</h4>
        </div>

        <div className="card-body">

          {blogs.length > 0 ? (
            blogs.map((blog) => (
              <div
                key={blog._id}
                className="border-bottom pb-3 mb-3"
              >
                <h5>{blog.title}</h5>

                <p>
                  ❤️ {blog.likes.length} Likes |
                  💬 {blog.comments.length} Comments
                </p>
              </div>
            ))
          ) : (
            <h5>No Blogs Yet</h5>
          )}

        </div>

      </div>

    </div>
  );
}

export default Profile;

