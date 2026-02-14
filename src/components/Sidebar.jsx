import React, { useContext } from "react";
import { BlogContext } from "../BlogContext";
import {
  FaPlus,
  FaHome,
  FaHistory,
  FaLock,
  FaSignOutAlt,
} from "react-icons/fa";
import profileImage from "../assests/4751d281-8622-4a7d-abb1-6ddafe3b367e.jpg";
import "./Sidebar.css";

const Sidebar = () => {
  const {
    blogs,
    currentPage,
    setCurrentPage,
    setSelectedBlog,
    setEditingBlog,
    isAdmin,
    setShowLoginModal,
    handleAdminLogout,
    handleUserLogout,
    currentUser,
  } = useContext(BlogContext);

  const handleAddBlog = () => {
    if (!isAdmin) {
      setShowLoginModal(true);
      return;
    }
    setEditingBlog({ title: "", content: "", author: "" });
  };

  const recentBlogs = [...blogs]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="profile-section">
          <img src={profileImage} alt="Profile" className="profile-img" />
          <div className="ai-badge-humanoid">AI</div>
        </div>
        <h1 className="logo">BlogHub</h1>
        <p className="tagline">Modern & Minimalist</p>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-btn ${currentPage === "home" ? "active" : ""}`}
          onClick={() => {
            setCurrentPage("home");
            setSelectedBlog(null);
          }}
        >
          <FaHome /> Home
        </button>
        <button
          className={`nav-btn ${currentPage === "timeline" ? "active" : ""}`}
          onClick={() => {
            setCurrentPage("timeline");
            setSelectedBlog(null);
          }}
        >
          <FaHistory /> Timeline
        </button>
      </nav>

      <button
        className="create-btn neumorphic-btn-primary"
        onClick={handleAddBlog}
      >
        <FaPlus /> New Blog
      </button>

      <div className="auth-buttons">
        {currentUser ? (
          <div className="user-section">
            <div className="user-info">
              <p className="user-name">{currentUser.username}</p>
              <p className="user-email">{currentUser.email}</p>
            </div>
            <button
              className="auth-btn logout-btn neumorphic-btn"
              onClick={handleUserLogout}
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        ) : isAdmin ? (
          <button
            className="auth-btn logout-btn neumorphic-btn"
            onClick={handleAdminLogout}
          >
            <FaSignOutAlt /> Logout
          </button>
        ) : (
          <button
            className="auth-btn login-btn neumorphic-btn"
            onClick={() => setShowLoginModal(true)}
          >
            <FaLock /> Login
          </button>
        )}
      </div>

      <div className="recent-blogs">
        <h3>Recent Blogs</h3>
        <div className="blogs-list">
          {recentBlogs.map((blog) => (
            <div
              key={blog.id}
              className="blog-item"
              onClick={() => {
                setSelectedBlog(blog);
                setCurrentPage("blog");
              }}
            >
              <p className="blog-item-title">{blog.title}</p>
              <small className="blog-item-date">
                {new Date(blog.created_at).toLocaleDateString()}
              </small>
            </div>
          ))}
        </div>
      </div>

      <footer className="sidebar-footer">
        <p>"The philosophy of continuous improvement."</p>
      </footer>
    </aside>
  );
};

export default Sidebar;
