import { useState } from "react";
import { blogAPI } from "../services/api";  // Import the blog API
import "./SellerAddBlogs.css";

const SellerAddBlog = () => {
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",  // Added author field
    category: "General",  // Added category field
    tags: "",  // Added tags field
  });
  
  const [imageFile, setImageFile] = useState(null);  // Handle file upload separately

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      // Create FormData to handle both text fields and file upload
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('content', form.content);
      formData.append('author', form.author);
      formData.append('category', form.category);
      formData.append('tags', form.tags);
      
      if (imageFile) {
        formData.append('image', imageFile);
      }

      // Use the correct API endpoint for creating blog with image
      await blogAPI.createBlogWithImage(formData);

      alert("Blog added successfully");
      setForm({ title: "", content: "", author: "", category: "General", tags: "" });
      setImageFile(null);
    } catch (error) {
      console.error("Error adding blog:", error);
      alert("Error adding blog: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="blog-form-container">
      <h2>Add New Blog</h2>

      <form onSubmit={submitHandler} className="blog-form">
        <input
          type="text"
          placeholder="Blog Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        <input
          type="text"
          placeholder="Author Name"
          value={form.author}
          onChange={(e) =>
            setForm({ ...form, author: e.target.value })
          }
          required
        />

        <select
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        >
          <option value="Organic Fertilizers">Organic Fertilizers</option>
          <option value="Chemical Fertilizers">Chemical Fertilizers</option>
          <option value="Soil Health">Soil Health</option>
          <option value="Crop Tips">Crop Tips</option>
          <option value="General">General</option>
        </select>

        <input
          type="text"
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={(e) =>
            setForm({ ...form, tags: e.target.value })
          }
        />

        <textarea
          placeholder="Blog Content"
          value={form.content}
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <button type="submit">Publish Blog</button>
      </form>
    </div>
  );
};

export default SellerAddBlog;