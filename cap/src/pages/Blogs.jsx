// src/pages/Blogs.jsx
import React from "react";
import { Link } from "react-router-dom";
import BlogList from "../componentsBlogs/BlogList";
import "./Blogs.css";

const Blogs = () => {
  return (
    <div className="blogs-page-full">

      {/* Add Blog Button */}
      <div className="blogs-action-full">
        <Link to="/add-blog" className="add-blog-btn">
          + Add Blog
        </Link>
      </div>

      {/* Blog List */}
      <div className="blogs-content-full">
        <BlogList />
      </div>

    </div>
  );
};

export default Blogs;