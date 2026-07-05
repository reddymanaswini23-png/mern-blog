import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    fetchBlog();
  }, []);

  const fetchBlog = async () => {
    try {
      const res = await API.get(`/blogs/${id}`);
      setBlog({
        title: res.data.title,
        content: res.data.content,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setBlog({
      ...blog,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await API.put(`/blogs/${id}`, blog, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog Updated Successfully!");
      navigate("/myblogs");
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "700px" }}>
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Edit Blog</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Title</label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={blog.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Content</label>
            <textarea
              className="form-control"
              rows="6"
              name="content"
              value={blog.content}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-warning w-100">
            Update Blog
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditBlog;