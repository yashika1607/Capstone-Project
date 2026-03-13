import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./BlogDetail.css";
import { blogAPI } from "../services/api";

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await blogAPI.getBlogById(id);
        // API returns: { success, blog }
        setBlog(response.data?.blog);
      } catch (err) {
        setError("Failed to load blog. It may have been removed.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  useEffect(() => {
    const fetchRelated = async () => {
      if (!blog?.category) return;
      try {
        const response = await blogAPI.getAllBlogs({
          category: blog.category,
          limit: 3,
        });
        const items = response.data?.blogs || [];
        setRelatedBlogs(items.filter((b) => b._id !== blog._id));
      } catch {
        // silently ignore related errors
      }
    };

    fetchRelated();
  }, [blog]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
        <span>Loading blog...</span>
      </div>
    );
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!blog) {
    return <p>Blog not found.</p>;
  }

  // Helper function to get the correct image URL
  const getImageUrl = (image) => {
    if (!image || image.trim() === '' || image.includes('via.placeholder.com')) {
      console.log('No valid image provided');
      return null;
    }
    
    console.log('Blog image value:', image);
    
    let finalUrl = image;
    
    // If it's already a full URL, use it directly
    if (image.startsWith('http://') || image.startsWith('https://')) {
      finalUrl = image;
    } 
    // If it contains /uploads/blogs/, it might be a partial URL
    else if (image.includes('/uploads/blogs/')) {
      // Extract filename from the path
      const filename = image.split('/uploads/blogs/').pop();
      finalUrl = `http://localhost:5000/uploads/blogs/${filename}`;
    }
    // Otherwise, construct the full URL from filename
    else {
      // Remove any leading slashes, paths, or URL parts
      let filename = image;
      // Remove full URL parts if somehow included
      filename = filename.replace(/^https?:\/\/[^\/]+/, '');
      // Remove leading slashes and path separators
      filename = filename.replace(/^[\\\/]+/, '');
      filename = filename.replace(/^.*[\\\/]/, '');
      
      finalUrl = `http://localhost:5000/uploads/blogs/${filename}`;
    }
    
    console.log('Final image URL:', finalUrl);
    return finalUrl;
  };

  const imageUrl = getImageUrl(blog.image);

  return (
    <article className="blog-detail">
      {imageUrl && (
        <div className="blog-detail__image-wrapper">
          <img
            src={imageUrl}
            alt={blog.title}
            className="blog-detail__image"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
      )}

      <div className="blog-detail__content">
        <h1 className="blog-detail__title">{blog.title}</h1>

        <div className="blog-detail__meta">
          {blog.author && (
            <span className="blog-detail__author">{blog.author}</span>
          )}
          {blog.createdAt && (
            <span className="blog-detail__date">
              {new Date(blog.createdAt).toLocaleDateString()}
            </span>
          )}
          {blog.category && (
            <span className="blog-detail__category">{blog.category}</span>
          )}
        </div>

        {blog.content && (
          <div className="blog-detail__body">
            {blog.content.split("\n").map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        )}
      </div>

      {relatedBlogs.length > 0 && (
        <section className="blog-detail__related">
          <h2>Related articles</h2>
          <div className="blog-detail__related-grid">
            {relatedBlogs.map((item) => (
              <Link key={item._id} to={`/blogs/${item._id}`}>
                <h3>{item.title}</h3>
                {item.createdAt && (
                  <span>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};

export default BlogDetail;


