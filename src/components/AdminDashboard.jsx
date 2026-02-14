import React, { useContext, useMemo } from "react";
import { BlogContext } from "../BlogContext";
import { FaEye, FaHeart, FaFileAlt, FaChartBar, FaTimes } from "react-icons/fa";
import "./AdminDashboard.css";

const AdminDashboard = ({ onClose }) => {
  const { blogs } = useContext(BlogContext);

  const stats = useMemo(() => {
    const totalLikes = blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0);
    const totalViews = blogs.reduce((sum, blog) => sum + (blog.views || 0), 0);
    const totalBlogs = blogs.length;

    // Get top blogs by engagement
    const topBlogs = [...blogs]
      .sort((a, b) => {
        const engagementA = (a.likes || 0) + (a.views || 0);
        const engagementB = (b.likes || 0) + (b.views || 0);
        return engagementB - engagementA;
      })
      .slice(0, 5);

    return {
      totalLikes,
      totalViews,
      totalBlogs,
      topBlogs,
      avgEngagementPerBlog:
        totalBlogs > 0 ? Math.round((totalLikes + totalViews) / totalBlogs) : 0,
    };
  }, [blogs]);

  return (
    <div className="dashboard-overlay">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="header-title">
            <FaChartBar className="header-icon" />
            <h2>Admin Dashboard</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card likes">
            <div className="stat-icon">
              <FaHeart />
            </div>
            <div className="stat-content">
              <p className="stat-label">Total Likes</p>
              <p className="stat-value">{stats.totalLikes}</p>
            </div>
          </div>

          <div className="stat-card views">
            <div className="stat-icon">
              <FaEye />
            </div>
            <div className="stat-content">
              <p className="stat-label">Total Views</p>
              <p className="stat-value">{stats.totalViews}</p>
            </div>
          </div>

          <div className="stat-card blogs">
            <div className="stat-icon">
              <FaFileAlt />
            </div>
            <div className="stat-content">
              <p className="stat-label">Blog Posts</p>
              <p className="stat-value">{stats.totalBlogs}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <h3>📊 Engagement Rate</h3>
          <div className="engagement-bar">
            <div className="engagement-metric">
              <span>Avg per Blog</span>
              <strong>{stats.avgEngagementPerBlog}</strong>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <h3>⭐ Top Performing Blogs</h3>
          <div className="top-blogs-list">
            {stats.topBlogs.length > 0 ? (
              stats.topBlogs.map((blog, idx) => {
                const engagement =
                  (blog.likes || 0) + (blog.shares || 0) + (blog.views || 0);
                return (
                  <div key={blog.id} className="top-blog-item">
                    <div className="rank">{idx + 1}</div>
                    <div className="blog-info">
                      <p className="blog-title">{blog.title}</p>
                      <div className="engagement-stats">
                        <span className="engagement-item">
                          <FaHeart /> {blog.likes || 0}
                        </span>
                        <span className="engagement-item">
                          <FaEye /> {blog.views || 0}
                        </span>
                      </div>
                    </div>
                    <div className="total-engagement">{engagement}</div>
                  </div>
                );
              })
            ) : (
              <p className="no-data">No blogs yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
