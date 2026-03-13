import React from "react";
import { NavLink } from "react-router-dom";
import "./NavbarBlogs.css";

const NavbarBlogs = () => {
  return (
    <div className="blogs-topbar">
      <div className="blogs-topbar-inner">
        <h2 className="blogs-title">Farmer Fertilizer Mart - Blogs</h2>

        <NavLink
          to="/add-blog"
          className={({ isActive }) =>
            `add-blog-btn ${isActive ? "active" : ""}`
          }
        >
          + Add Blog
        </NavLink>
      </div>
    </div>
  );
};

export default NavbarBlogs;