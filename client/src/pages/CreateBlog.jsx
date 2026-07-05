import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast } from "react-toastify";

function CreateBlog() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [tags, setTags] = useState("");
  const [image, setImage] = useState(null);

  const [topic, setTopic] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [loading, setLoading] = useState(false);

  // ==========================
  // Generate Blog with AI
  // ==========================
  const generateWithAI = async () => {
    if (!topic.trim()) {
      toast.warning("Please enter a topic.");
      return;
    }

    try {
      setLoadingAI(true);

      const res = await API.post("/ai/generate", {
        topic,
      });

      console.log("AI Response:", res.data);

      const aiText = res.data.blog;

      if (!aiText) {
        toast.error("No response received from AI.");
        return;
      }

      const titleMatch = aiText.match(/Title:\s*(.*)/i);
      const contentMatch = aiText.match(/Content:\s*([\s\S]*)/i);

      if (titleMatch) {
        setTitle(titleMatch[1].trim());
      } else {
        setTitle(topic);
      }

      if (contentMatch) {
        setContent(contentMatch[1].trim());
      } else {
        setContent(aiText);
      }

      toast.success("AI Blog Generated!");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "AI generation failed."
      );
    } finally {
      setLoadingAI(false);
    }
  };

  // ==========================
  // Create Blog
  // ==========================
  const submitHandler = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.warning("Title and Content are required.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("content", content);
      formData.append("category", category);
      formData.append("tags", tags);

      if (image) {
        formData.append("image", image);
      }

      const res = await API.post("/blogs", formData);

      console.log(res.data);

      toast.success("🎉 Blog Created Successfully!");

      navigate("/myblogs");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to create blog."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow-lg p-4">

        <h2 className="text-center mb-4">
          ✍️ Create Blog
        </h2>

        {/* AI Generator */}

        <div className="card bg-light p-3 mb-4">

          <h4>🤖 AI Blog Generator</h4>

          <input
            type="text"
            className="form-control mt-3"
            placeholder="Example: React Hooks"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <button
            className="btn btn-success mt-3"
            onClick={generateWithAI}
            disabled={loadingAI}
          >
            {loadingAI
              ? "Generating..."
              : "✨ Generate with AI"}
          </button>

        </div>

        <form onSubmit={submitHandler}>

          <div className="mb-3">
            <label className="form-label">
              Blog Title
            </label>

            <input
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">

            <label className="form-label">
              Category
            </label>

            <select
              className="form-select"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option>General</option>
              <option>Technology</option>
              <option>Programming</option>
              <option>Education</option>
              <option>Travel</option>
              <option>Business</option>
              <option>Sports</option>
              <option>Health</option>
            </select>

          </div>

          <div className="mb-3">

            <label className="form-label">
              Tags
            </label>

            <input
              className="form-control"
              placeholder="react,node,mongodb"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Upload Image
            </label>

            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) =>
                setImage(e.target.files[0])
              }
            />

            {image && (
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="img-fluid rounded mt-3"
                style={{
                  maxHeight: "250px",
                  objectFit: "cover",
                }}
              />
            )}

          </div>

          <div className="mb-3">

            <label className="form-label">
              Blog Content
            </label>

            <textarea
              rows="12"
              className="form-control"
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
              required
            />

          </div>

          <button
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading
              ? "Publishing..."
              : "🚀 Publish Blog"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreateBlog;