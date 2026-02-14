import React, { createContext, useState, useEffect } from "react";
import {
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  toggleLikeBlog,
  addViewBlog,
  testConnection,
} from "./services/SupabaseService";

// Simple encryption/decryption for password (for backward compatibility with admin)
const encryptPassword = (password) => {
  return btoa(password); // Base64 encoding
};

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userFavorites, setUserFavorites] = useState([]);

  // Admin credentials (legacy)
  const ADMIN_USERNAME = "jaisnav";
  const ADMIN_PASSWORD_ENCRYPTED = encryptPassword("sivamaha76@S");

  // Load blogs from Supabase on mount and test connection
  useEffect(() => {
    const initializeApp = async () => {
      setLoading(true);
      setError(null);

      try {
        // Check for stored user session
        const storedUser = localStorage.getItem("currentUser");
        if (storedUser) {
          const user = JSON.parse(storedUser);
          setCurrentUser(user);
          // If user is admin, set isAdmin
          if (user.isAdmin) {
            setIsAdmin(true);
          }
        }

        // Test connection first
        console.log("🚀 Initializing App - Testing Supabase Connection...");
        const isConnected = await testConnection();

        if (!isConnected) {
          throw new Error(
            "❌ Cannot connect to Supabase. Please check your .env.local credentials and ensure SQL schema is set up.",
          );
        }

        // Fetch blogs
        console.log("📡 Fetching blogs from Supabase...");
        const data = await fetchBlogs();
        setBlogs(data);
        console.log(
          "✅ App initialized successfully with",
          data.length,
          "blogs",
        );
      } catch (err) {
        console.error("❌ Initialization Error:", err.message);
        setError(
          err.message ||
            "Failed to connect to Supabase. Check console for details.",
        );
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  const handleAdminLogin = (username, password) => {
    if (
      username === ADMIN_USERNAME &&
      encryptPassword(password) === ADMIN_PASSWORD_ENCRYPTED
    ) {
      setIsAdmin(true);
      setShowLoginModal(false);
      return true;
    }
    return false;
  };

  const handleUserLogin = async (user) => {
    try {
      console.log("🔐 User login:", user.email);
      setCurrentUser(user);

      // If user has isAdmin flag, set isAdmin state
      if (user.isAdmin) {
        setIsAdmin(true);
      }

      localStorage.setItem("currentUser", JSON.stringify(user));
      setShowLoginModal(false);
      return user;
    } catch (err) {
      console.error("❌ Error handling user login:", err.message);
      setError(err.message);
      throw err;
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setEditingBlog(null);
    setShowDashboard(false);
  };

  const handleUserLogout = () => {
    setCurrentUser(null);
    setUserFavorites([]);
    setIsAdmin(false);
    localStorage.removeItem("currentUser");
    setEditingBlog(null);
    setShowDashboard(false);
  };

  const addBlog = async (newBlog) => {
    try {
      setError(null);
      setLoading(true);
      console.log("📝 Adding blog:", newBlog.title);

      const blog = await createBlog({
        title: newBlog.title,
        content: newBlog.content,
        author: newBlog.author,
      });

      if (!blog) {
        throw new Error("Failed to create blog - no response from server");
      }

      console.log("✅ Blog added to state:", blog.id);
      setBlogs([blog, ...blogs]);
      return blog;
    } catch (err) {
      const errorMsg = err.message || "Error creating blog";
      console.error("❌ Error creating blog:", errorMsg);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateBlogData = async (id, updatedBlog) => {
    try {
      setError(null);
      setLoading(true);
      console.log("✏️ Updating blog:", id);

      const blog = await updateBlog(id, updatedBlog);
      if (blog) {
        setBlogs(blogs.map((b) => (b.id === id ? blog : b)));
      }
      return blog;
    } catch (err) {
      const errorMsg = err.message || "Error updating blog";
      console.error("❌ Error updating blog:", errorMsg);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteBlogData = async (id) => {
    try {
      setError(null);
      setLoading(true);
      console.log("🗑️ Deleting blog:", id);

      const success = await deleteBlog(id);
      if (success) {
        setBlogs(blogs.filter((blog) => blog.id !== id));
        if (selectedBlog?.id === id) {
          setSelectedBlog(null);
        }
      }
      return success;
    } catch (err) {
      const errorMsg = err.message || "Error deleting blog";
      console.error("❌ Error deleting blog:", errorMsg);
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async (id) => {
    try {
      setError(null);
      setLoading(true);
      const result = await toggleLikeBlog(id, "anonymous");
      if (result) {
        setBlogs(
          blogs.map((blog) =>
            blog.id === id
              ? {
                  ...blog,
                  likes: result.count,
                  liked: result.liked,
                }
              : blog,
          ),
        );
      }
    } catch (err) {
      console.error("❌ Error toggling like:", err.message);
      setError(err.message || "Error toggling like");
    } finally {
      setLoading(false);
    }
  };

  const addView = async (id) => {
    try {
      setError(null);
      const newCount = await addViewBlog(id);
      if (newCount !== null) {
        setBlogs(
          blogs.map((blog) =>
            blog.id === id ? { ...blog, views: newCount } : blog,
          ),
        );
      }
    } catch (err) {
      console.error("❌ Error adding view:", err.message);
      // Don't show error for view tracking - it's not critical
    }
  };

  return (
    <BlogContext.Provider
      value={{
        blogs,
        loading,
        error,
        currentPage,
        setCurrentPage,
        selectedBlog,
        setSelectedBlog,
        editingBlog,
        setEditingBlog,
        addBlog,
        updateBlog: updateBlogData,
        deleteBlog: deleteBlogData,
        toggleLike,
        addView,
        isAdmin,
        setIsAdmin,
        handleAdminLogin,
        handleAdminLogout,
        handleUserLogin,
        handleUserLogout,
        currentUser,
        setCurrentUser,
        userFavorites,
        setUserFavorites,
        showLoginModal,
        setShowLoginModal,
        showDashboard,
        setShowDashboard,
        setError,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
