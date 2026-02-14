import React, { useContext } from "react";
import "./App.css";
import { BlogContext, BlogProvider } from "./BlogContext";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import BlogTimeline from "./components/BlogTimeline";
import BlogPost from "./components/BlogPost";
import BlogEditor from "./components/BlogEditor";
import AuthModal from "./components/AuthModal";
import AdminDashboard from "./components/AdminDashboard";
import LoadingScreen from "./components/LoadingScreen";

function AppContent() {
  const {
    currentPage,
    selectedBlog,
    editingBlog,
    showLoginModal,
    showDashboard,
    setShowDashboard,
    isAdmin,
    error,
    setError,
    setShowLoginModal,
    handleUserLogin,
    loading,
  } = useContext(BlogContext);

  return (
    <div className="app-container">
      <LoadingScreen isVisible={loading} />
      {error && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            backgroundColor: "#ff6b6b",
            color: "white",
            padding: "15px 20px",
            zIndex: 9999,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 4px 12px rgba(255, 107, 107, 0.3)",
          }}
        >
          <span>⚠️ {error}</span>
          <button
            onClick={() => setError(null)}
            style={{
              background: "none",
              border: "none",
              color: "white",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>
      )}
      {showLoginModal && (
        <AuthModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleUserLogin}
        />
      )}
      {isAdmin && showDashboard && (
        <AdminDashboard onClose={() => setShowDashboard(false)} />
      )}
      <Sidebar />
      <main className="main-content">
        {editingBlog && <BlogEditor />}
        {!editingBlog && currentPage === "home" && <Home />}
        {!editingBlog && currentPage === "timeline" && <BlogTimeline />}
        {!editingBlog && currentPage === "blog" && selectedBlog && <BlogPost />}
      </main>
    </div>
  );
}

function App() {
  return (
    <BlogProvider>
      <AppContent />
    </BlogProvider>
  );
}

export default App;
