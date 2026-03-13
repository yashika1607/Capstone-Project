import React, { useState, useEffect, useContext } from "react";
import "./AddBlog.css";
import { blogAPI } from "../services/api";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const AddBlog = () => {
  const navigate = useNavigate();
  const { user } = useContext(AppContext); // logged-in user

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    content: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Automatically fill author when user logs in
  useEffect(() => {
    if (user?.name) {
      setFormData((prev) => ({ ...prev, author: user.name }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.title || !formData.content) {
      setError("Title and Content are required.");
      return;
    }

    try {
      setLoading(true);

      const payload = new FormData();
      payload.append("title", formData.title);
      payload.append("author", formData.author); // auto-filled
      payload.append("category", formData.category);
      payload.append("content", formData.content);

      if (imageFile) {
        payload.append("image", imageFile);
      }

      await blogAPI.createBlogWithImage(payload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setSuccess("Blog created successfully!");
      setFormData({
        title: "",
        author: user.name, // keep author for next blog
        category: "",
        content: "",
      });
      setImageFile(null);
      setImagePreview(null);

      setTimeout(() => navigate("/"), 800);
    } catch (err) {
      const backendMessage =
        err?.response?.data?.message || err?.response?.data?.error;

      setError(backendMessage || "Failed to create blog.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="add-blog-wrapper">
      <div className="add-blog-card">
        <h1 className="add-blog__title">Create New Blog</h1>

        {error && <div className="error">{error}</div>}
        {success && <div className="add-blog__success">{success}</div>}

        <form className="add-blog__form" onSubmit={handleSubmit}>
          
          {/* LEFT SIDE */}
          <div className="add-blog__left">
            <div className="add-blog__field">
              <label>Title *</label>
              <input
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter blog title"
              />
            </div>

            <div className="add-blog__field">
              <label>Author *</label>
              <input
                name="author"
                type="text"
                value={formData.author}
                readOnly
                placeholder="Author name"
              />
            </div>

            <div className="add-blog__field">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                <option value="Organic Fertilizers">Organic Fertilizers</option>
                <option value="Chemical Fertilizers">Chemical Fertilizers</option>
                <option value="Soil Health">Soil Health</option>
                <option value="Crop Tips">Crop Tips</option>
                <option value="General">General</option>
              </select>
            </div>

            <div className="add-blog__field">
              <label>Cover Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>

            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
              </div>
            )}
          </div>

          {/* RIGHT SIDE */}
          <div className="add-blog__right">
            <div className="add-blog__field">
              <label>Content *</label>
              <textarea
                name="content"
                rows="12"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write your blog content here..."
              />
            </div>
          </div>

          <div className="add-blog__actions">
            <button
              className="btn-primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Saving..." : "Publish Blog"}
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default AddBlog;