import React, { useContext } from "react";
import { BlogContext } from "../BlogContext";
import { FaHeart, FaEdit, FaTrash, FaArrowRight } from "react-icons/fa";
import "./BlogTimeline.css";

const BlogTimeline = () => {
  const {
    blogs,
    setSelectedBlog,
    setCurrentPage,
    toggleLike,
    setEditingBlog,
    deleteBlog,
    isAdmin,
  } = useContext(BlogContext);

  // Group blogs by year
  const groupedBlogs = blogs.reduce((acc, blog) => {
    const year = new Date(blog.created_at).getFullYear();
    if (!acc[year]) acc[year] = [];
    acc[year].push(blog);
    return acc;
  }, {});

  const sortedYears = Object.keys(groupedBlogs).sort((a, b) => b - a);

  const handleBlogClick = (blog) => {
    setSelectedBlog(blog);
    setCurrentPage("blog");
  };

  return (
    <div className="timeline-container">
      <div className="timeline-header">
        <h2>Blog Timeline</h2>
        <p>Journey through time with our posts</p>
      </div>

      <div className="timeline">
        {sortedYears.map((year) => (
          <div key={year} className="timeline-year">
            <div className="timeline-year-marker">
              <h3>{year}</h3>
            </div>

            <div className="timeline-posts">
              {groupedBlogs[year]
                .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                .map((blog, index) => (
                  <div key={blog.id} className="timeline-item">
                    <div
                      className={`timeline-dot ${index === 0 ? "active" : ""}`}
                    ></div>

                    <div className="timeline-content neumorphic-card">
                      <div className="timeline-date">
                        {new Date(blog.created_at).toLocaleDateString("en-US", {
                          month: "2-digit",
                          day: "2-digit",
                          year: "numeric",
                        })}
                      </div>

                      <h4 className="timeline-title">{blog.title}</h4>
                      <p className="timeline-excerpt">
                        {blog.content.substring(0, 150)}...
                      </p>

                      <div className="timeline-actions">
                        <button
                          className={`action-btn like-btn ${blog.liked ? "liked" : ""}`}
                          onClick={() => toggleLike(blog.id)}
                        >
                          <FaHeart /> {blog.likes}
                        </button>
                        {isAdmin && (
                          <>
                            <button
                              className="admin-btn edit-btn"
                              onClick={() => setEditingBlog(blog)}
                            >
                              <FaEdit />
                            </button>
                            <button
                              className="admin-btn delete-btn"
                              onClick={() => deleteBlog(blog.id)}
                            >
                              <FaTrash />
                            </button>
                          </>
                        )}
                        <button
                          className="read-more-btn-small"
                          onClick={() => handleBlogClick(blog)}
                        >
                          Read <FaArrowRight style={{ marginLeft: "5px" }} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogTimeline;
