import React, { useContext, useEffect } from "react";
import { BlogContext } from "../BlogContext";
import { FaHeart, FaArrowLeft, FaEdit, FaTrash } from "react-icons/fa";
import "./BlogPost.css";

const BlogPost = () => {
  const {
    selectedBlog,
    setCurrentPage,
    setSelectedBlog,
    toggleLike,
    addView,
    setEditingBlog,
    deleteBlog,
    isAdmin,
    currentUser,
    setShowLoginModal,
  } = useContext(BlogContext);

  useEffect(() => {
    if (selectedBlog?.id && !isAdmin) {
      addView(selectedBlog.id);
    }
  }, [selectedBlog?.id, addView, isAdmin]);

  if (!selectedBlog) {
    return null;
  }

  // If user is not logged in, show login prompt
  if (!currentUser && !isAdmin) {
    return (
      <div className="blog-post-overlay">
        <div className="blog-post-container">
          <button
            className="back-btn neumorphic-btn"
            onClick={() => {
              setCurrentPage("home");
              setSelectedBlog(null);
            }}
          >
            <FaArrowLeft /> Back
          </button>

          <article className="post-article neumorphic-card login-prompt">
            <h2>Log in to Read Full Content</h2>
            <p>
              Please create an account or log in to view the complete blog post.
            </p>
            <button
              className="login-prompt-btn"
              onClick={() => setShowLoginModal(true)}
            >
              Log In / Sign Up
            </button>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-overlay">
      <div className="blog-post-container">
        <button
          className="back-btn neumorphic-btn"
          onClick={() => {
            setCurrentPage("home");
            setSelectedBlog(null);
          }}
        >
          <FaArrowLeft /> Back
        </button>

        <article className="post-article neumorphic-card">
          <div className="post-header">
            <h1 className="post-title">{selectedBlog.title}</h1>
            <div className="post-meta">
              <time className="post-date">
                📅{" "}
                {new Date(selectedBlog.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span className="post-author">✍️ {selectedBlog.author}</span>
              <span className="post-views">
                👁️ {selectedBlog.views || 0} Views
              </span>
            </div>
          </div>

          <div className="post-content">
            {selectedBlog.content.split("\n\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="post-actions">
            <button
              className={`action-btn like-btn large ${selectedBlog.liked ? "liked" : ""}`}
              onClick={() => toggleLike(selectedBlog.id)}
            >
              <FaHeart /> {selectedBlog.likes} Likes
            </button>
          </div>

          <div className="post-admin-actions">
            {isAdmin && (
              <>
                <button
                  className="admin-btn edit-btn"
                  onClick={() => setEditingBlog(selectedBlog)}
                >
                  <FaEdit /> Edit
                </button>
                <button
                  className="admin-btn delete-btn"
                  onClick={() => {
                    deleteBlog(selectedBlog.id);
                    setCurrentPage("home");
                    setSelectedBlog(null);
                  }}
                >
                  <FaTrash /> Delete
                </button>
              </>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPost;
