import React, { useContext, useState } from "react";
import { BlogContext } from "../BlogContext";
import { FaTimes, FaLock } from "react-icons/fa";
import "./LoginModal.css";

const LoginModal = () => {
  const { handleAdminLogin, setShowLoginModal, setShowDashboard } =
    useContext(BlogContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    if (handleAdminLogin(username, password)) {
      setUsername("");
      setPassword("");
      setShowDashboard(true);
      setShowLoginModal(false);
    } else {
      setError("Invalid credentials");
      setPassword("");
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-container neumorphic-card">
        <div className="login-header">
          <FaLock className="lock-icon" />
          <h2>Admin Login</h2>
          <button
            className="close-btn"
            onClick={() => setShowLoginModal(false)}
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="neumorphic-input"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="neumorphic-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="neumorphic-btn-primary login-btn">
            Login
          </button>
        </form>

        <p className="login-hint">
          Use credentials provided to access admin features
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
