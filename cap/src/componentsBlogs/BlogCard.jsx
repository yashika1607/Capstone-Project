// BlogCard.jsx - COMPLETE REPLACEMENT
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./BlogCard.css";

// Local SVG fallback
const LOCAL_FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400' viewBox='0 0 800 400'%3E%3Crect width='800' height='400' fill='%23333333'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='%23FFFFFF' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E";

const BlogCard = ({ blog }) => {
  const [imageSrc, setImageSrc] = useState(LOCAL_FALLBACK);
  const navigate = useNavigate();

  useEffect(() => {
    if (!blog) {
      setImageSrc(LOCAL_FALLBACK);
      return;
    }

    if (
      blog.image &&
      blog.image.trim() !== "" &&
      !blog.image.includes("via.placeholder.com")
    ) {
      let finalUrl = blog.image;

      if (
        blog.image.startsWith("http://") ||
        blog.image.startsWith("https://")
      ) {
        finalUrl = blog.image;
      } else if (blog.image.includes("/uploads/blogs/")) {
        const filename = blog.image.split("/uploads/blogs/").pop();
        finalUrl = `http://localhost:5000/uploads/blogs/${filename}`;
      } else {
        let filename = blog.image;
        filename = filename.replace(/^https?:\/\/[^\/]+/, "");
        filename = filename.replace(/^[\\\/]+/, "");
        filename = filename.replace(/^.*[\\\/]/, "");
        finalUrl = `http://localhost:5000/uploads/blogs/${filename}`;
      }

      setImageSrc(finalUrl);
    } else {
      setImageSrc(LOCAL_FALLBACK);
    }
  }, [blog]);

  const handleImageError = () => {
    setImageSrc(LOCAL_FALLBACK);
  };

  const handleReadMore = () => {
    if (blog?._id) {
      navigate(`/blogs/${blog._id}`);
    }
  };

  if (!blog) {
    return (
      <div className="blog-card">
        <div className="blog-card__image-container">
          <img
            src={LOCAL_FALLBACK}
            alt="Blog placeholder"
            className="blog-card__image"
          />
        </div>
        <div className="blog-card__content">
          <h3 className="blog-card__title">No Blog Data</h3>
        </div>
      </div>
    );
  }

  return (
    <article className="blog-card">
      <div className="blog-card__image-container">
        <img
          src={imageSrc}
          alt={blog.title || "Blog post"}
          className="blog-card__image"
          onError={handleImageError}
        />
      </div>

      <div className="blog-card__content">
        <h3 className="blog-card__title">
          {blog.title || "Untitled Post"}
        </h3>

        <p className="blog-card__excerpt">
          {blog.excerpt ||
            (blog.content && blog.content.substring(0, 120)) ||
            "No description available."}
          {blog.content?.length > 120 ? "..." : ""}
        </p>

        <div className="blog-card__meta">
          {blog.author && (
            <span className="blog-card__author">
              By{" "}
              {typeof blog.author === "object"
                ? blog.author.name
                : blog.author}
            </span>
          )}

          {blog.createdAt && (
            <span className="blog-card__date">
              {new Date(blog.createdAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* ✅ Read More Button */}
        <button
          className="blog-card__readmore"
          onClick={handleReadMore}
        >
          Read More →
        </button>
      </div>
    </article>
  );
};

export default BlogCard;