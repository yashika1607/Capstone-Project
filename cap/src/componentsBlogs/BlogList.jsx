import React, { useEffect, useState } from "react";
import "./BlogList.css";
import { blogAPI } from "../services/api";
import BlogCard from "./BlogCard.jsx";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sort, setSort] = useState("latest");

  // debounce search input so we don't refetch on every keystroke
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [searchInput]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await blogAPI.getAllBlogs({
          category,
          search,
          page,
          sort,
        });

        setBlogs(response.data?.blogs || []);
        setTotalPages(response.data?.totalPages || 1);
      } catch (err) {
        setError("Failed to load blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [category, search, page, sort]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
        <span>Loading blogs...</span>
      </div>
    );
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <section className="blog-list">
      <header className="blog-list__header">
        <div>
          <h1 className="blog-list__title">Knowledge Center</h1>
          <p className="blog-list__subtitle">
            Practical tips, fertilizer guidance and crop care articles.
          </p>
        </div>

        <div className="blog-list__controls">
          <div className="blog-list__search">
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
              }}
            />
          </div>
          <select
            className="blog-list__sort"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="popular">Most viewed</option>
            <option value="title_asc">Title A-Z</option>
            <option value="title_desc">Title Z-A</option>
          </select>
        </div>
      </header>

      <div className="blog-list__filters">
        {["All", "Organic Fertilizers", "Chemical Fertilizers", "Soil Health", "Crop Tips", "General"].map(
          (cat) => (
            <button
              key={cat}
              type="button"
              className={`blog-list__pill ${
                category === cat ? "blog-list__pill--active" : ""
              }`}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
            >
              {cat}
            </button>
          )
        )}
      </div>

      <div className="blog-list__grid">
        {blogs.length === 0 ? (
          <p className="blog-list-empty">
            No blogs match your filters. Try changing search or category.
          </p>
        ) : (
          blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)
        )}
      </div>

      {totalPages > 1 && (
        <div className="blog-list__pagination">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default BlogList;


