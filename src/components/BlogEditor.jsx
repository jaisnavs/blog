import React, { useContext, useState, useEffect } from "react";
import { BlogContext } from "../BlogContext";
import { FaSave, FaTimes } from "react-icons/fa";
import "./BlogEditor.css";

const BlogEditor = () => {
  const {
    editingBlog,
    setEditingBlog,
    addBlog,
    updateBlog,
    isAdmin,
    setError,
  } = useContext(BlogContext);
  const [formData, setFormData] = useState(
    editingBlog || {
      title: "",
      author: "",
      content: "",
    },
  );
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    if (editingBlog) {
      setFormData(editingBlog);
    }
  }, [editingBlog]);

  if (!isAdmin) {
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setLocalError(null);
  };

  const validateForm = () => {
    if (!formData.title || formData.title.trim() === "") {
      setLocalError("Blog title is required");
      return false;
    }
    if (!formData.author || formData.author.trim() === "") {
      setLocalError("Author name is required");
      return false;
    }
    if (!formData.content || formData.content.trim() === "") {
      setLocalError("Blog content is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setLocalError(null);

    try {
      console.log("📝 Submitting blog form...");
      if (editingBlog.id) {
        console.log("🔄 Updating existing blog");
        await updateBlog(editingBlog.id, formData);
      } else {
        console.log("✨ Creating new blog");
        await addBlog(formData);
      }
      console.log("✅ Blog saved successfully!");
      setEditingBlog(null);
    } catch (error) {
      console.error("❌ Submit Error:", error);
      const errorMessage =
        error.message || "Error saving blog. Please try again.";
      setLocalError(errorMessage);
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="editor-overlay">
      <div className="editor-container neumorphic-card">
        <div className="editor-header">
          <h2>{editingBlog.id ? "Edit Blog" : "Create New Blog"}</h2>
          <button className="close-btn" onClick={() => setEditingBlog(null)}>
            <FaTimes />
          </button>
        </div>

        {localError && (
          <div
            style={{
              backgroundColor: "#ffebee",
              color: "#c62828",
              padding: "12px 15px",
              borderRadius: "8px",
              marginBottom: "15px",
              borderLeft: "4px solid #c62828",
              fontSize: "14px",
            }}
          >
            ❌ {localError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="editor-form">
          <div className="form-group">
            <label htmlFor="title">Blog Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              required
              className="neumorphic-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author Name *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Your name"
              required
              className="neumorphic-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Blog Content *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your blog content here... (Separate paragraphs with double line breaks)"
              required
              rows="10"
              className="neumorphic-textarea"
            />
          </div>

          <div className="editor-actions">
            <button
              type="submit"
              className="neumorphic-btn-primary"
              disabled={submitting}
            >
              <FaSave />{" "}
              {submitting ? "Saving..." : editingBlog.id ? "Update" : "Publish"}
            </button>
            <button
              type="button"
              className="neumorphic-btn-secondary"
              onClick={() => setEditingBlog(null)}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogEditor;
