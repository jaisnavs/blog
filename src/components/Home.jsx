import React, { useContext, useState } from "react";
import { BlogContext } from "../BlogContext";
import { FaHeart, FaEdit, FaTrash, FaChartBar } from "react-icons/fa";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";
import "./Home.css";

const Home = () => {
  const {
    blogs,
    loading,
    setSelectedBlog,
    setCurrentPage,
    toggleLike,
    setEditingBlog,
    deleteBlog,
    isAdmin,
    addView,
    setShowDashboard,
  } = useContext(BlogContext);

  // Pagination state
  const [currentPage, setCurrentPageNum] = useState(1);
  const blogsPerPage = 12; // 12 blogs per page for better performance

  const recentBlogs = [...blogs].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at),
  );

  // Calculate pagination
  const totalPages = Math.ceil(recentBlogs.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const endIndex = startIndex + blogsPerPage;
  const paginatedBlogs = recentBlogs.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPageNum(page);
    // Scroll to top of blogs
    document
      .querySelector(".blogs-grid")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBlogClick = (blog) => {
    addView(blog.id);
    setSelectedBlog(blog);
    setCurrentPage("blog");
  };

  const handleSearchSelect = (blog) => {
    addView(blog.id);
    setSelectedBlog(blog);
    setCurrentPage("blog");
  };

  if (loading) {
    return (
      <div className="home-container">
        <div className="home-header">
          <h2>Loading Your Blog...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <div className="header-top">
          {isAdmin && (
            <button
              className="dashboard-button"
              onClick={() => setShowDashboard(true)}
              title="View Admin Dashboard"
            >
              <FaChartBar /> Dashboard
            </button>
          )}
          <div className="header-title">
            <h2>Neural Net</h2>
          </div>
          <div className="search-bar-wrapper">
            <SearchBar blogs={blogs} onSelectBlog={handleSearchSelect} />
          </div>
        </div>
      </div>

      <div className="blogs-grid">
        {paginatedBlogs.length > 0 ? (
          paginatedBlogs.map((blog) => (
            <article key={blog.id} className="blog-card neumorphic-card">
              <div
                className="blog-content"
                onClick={() => handleBlogClick(blog)}
                style={{ cursor: "pointer" }}
              >
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-excerpt">
                  {blog.content.substring(0, 120)}...
                </p>

                <div className="blog-meta">
                  <small className="blog-date">
                    {new Date(blog.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </small>
                  <small className="blog-author">by {blog.author}</small>
                </div>

                <div className="blog-actions">
                  <button
                    className={`action-btn like-btn ${blog.liked ? "liked" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(blog.id);
                    }}
                  >
                    <FaHeart /> {blog.likes}
                  </button>
                </div>

                <div className="admin-actions">
                  {isAdmin ? (
                    <>
                      <button
                        className="admin-btn edit-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingBlog(blog);
                        }}
                        title="Edit blog"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="admin-btn delete-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteBlog(blog.id);
                        }}
                        title="Delete blog"
                      >
                        <FaTrash />
                      </button>
                    </>
                  ) : null}
                  <button
                    className="read-more-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBlogClick(blog);
                    }}
                  >
                    Read More
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "3rem",
            }}
          >
            <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>
              No blogs found
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default Home;
