import React, { useState } from "react";
import {
  FaTimes,
  FaLock,
  FaUserPlus,
  FaEnvelope,
  FaCheck,
} from "react-icons/fa";
import {
  registerUser,
  verifyOTP,
  loginUser,
  resendOTP,
} from "../services/AuthService";
import "./LoginModal.css";
import "./AuthModal.css";

const AuthModal = ({ onClose, onLoginSuccess }) => {
  // Tabs: login | register | verify-otp
  const [activeTab, setActiveTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [otpResent, setOtpResent] = useState(false);

  // Login form state
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  // Register form state
  const [registerData, setRegisterData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  // OTP verification state
  const [otpData, setOtpData] = useState({ email: "", otp: "" });

  // ==================== HANDLE LOGIN ====================
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!loginData.email || !loginData.password) {
      setError("Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      const result = await loginUser(loginData.email, loginData.password);
      setSuccess("Login successful!");
      setLoginData({ email: "", password: "" });

      // Call parent handler
      if (onLoginSuccess) {
        onLoginSuccess(result);
      }

      setTimeout(() => onClose(), 1500);
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // ==================== HANDLE REGISTER ====================
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !registerData.email ||
      !registerData.username ||
      !registerData.password ||
      !registerData.confirmPassword
    ) {
      setError("All fields are required");
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (registerData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const result = await registerUser(
        registerData.email,
        registerData.username,
        registerData.password,
      );

      setSuccess(result.message);
      // Move to OTP verification
      setOtpData({ email: registerData.email, otp: "" });
      setRegisterData({
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
      });

      // Auto-switch to OTP tab
      setTimeout(() => setActiveTab("verify-otp"), 1500);
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // ==================== HANDLE OTP VERIFICATION ====================
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!otpData.email || !otpData.otp) {
      setError("Please enter email and OTP");
      return;
    }

    setLoading(true);
    try {
      const result = await verifyOTP(otpData.email, otpData.otp);
      setSuccess(result.message);
      setOtpData({ email: "", otp: "" });

      // Go back to login
      setTimeout(() => setActiveTab("login"), 2000);
    } catch (err) {
      setError(err.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // ==================== HANDLE RESEND OTP ====================
  const handleResendOTP = async () => {
    setError("");
    setSuccess("");

    if (!otpData.email) {
      setError("Email is required");
      return;
    }

    setLoading(true);
    try {
      const result = await resendOTP(otpData.email);
      setSuccess("New OTP sent to your email!");
      setOtpResent(true);
      // Reset resent flag after 3 seconds
      setTimeout(() => setOtpResent(false), 3000);
    } catch (err) {
      setError(err.message || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-container">
        <div className="auth-header">
          <FaLock className="auth-icon" />
          <h2>Neural Net Auth</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* ==================== TABS ==================== */}
        <div className="auth-tabs">
          <button
            className={`tab-btn ${activeTab === "login" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("login");
              setError("");
              setSuccess("");
            }}
          >
            <FaLock /> Login
          </button>
          <button
            className={`tab-btn ${activeTab === "register" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("register");
              setError("");
              setSuccess("");
            }}
          >
            <FaUserPlus /> Register
          </button>
          {activeTab === "verify-otp" && (
            <button className="tab-btn active">
              <FaCheck /> Verify OTP
            </button>
          )}
        </div>

        {/* ==================== LOGIN TAB ==================== */}
        {activeTab === "login" && (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label htmlFor="login-email">
                <FaEnvelope /> Email or Username
              </label>
              <input
                type="text"
                id="login-email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                placeholder="Enter email or username"
                className="auth-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">
                <FaLock /> Password
              </label>
              <input
                type="password"
                id="login-password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                placeholder="Enter password"
                className="auth-input"
              />
            </div>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <button
              type="submit"
              className="auth-btn-primary"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="auth-hint">
              New to Neural Net?{" "}
              <button
                type="button"
                className="tab-link"
                onClick={() => setActiveTab("register")}
              >
                Create account
              </button>
            </p>
          </form>
        )}

        {/* ==================== REGISTER TAB ==================== */}
        {activeTab === "register" && (
          <form onSubmit={handleRegister} className="auth-form">
            <div className="form-group">
              <label htmlFor="reg-email">
                <FaEnvelope /> Email
              </label>
              <input
                type="email"
                id="reg-email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
                placeholder="Enter email"
                className="auth-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-username">Username</label>
              <input
                type="text"
                id="reg-username"
                value={registerData.username}
                onChange={(e) =>
                  setRegisterData({ ...registerData, username: e.target.value })
                }
                placeholder="Choose username"
                className="auth-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-password">Password</label>
              <input
                type="password"
                id="reg-password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
                placeholder="Min 6 characters"
                className="auth-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm">Confirm Password</label>
              <input
                type="password"
                id="reg-confirm"
                value={registerData.confirmPassword}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="Confirm password"
                className="auth-input"
              />
            </div>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <button
              type="submit"
              className="auth-btn-primary"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <p className="auth-hint">
              Already have an account?{" "}
              <button
                type="button"
                className="tab-link"
                onClick={() => setActiveTab("login")}
              >
                Login
              </button>
            </p>
          </form>
        )}

        {/* ==================== OTP VERIFICATION TAB ==================== */}
        {activeTab === "verify-otp" && (
          <form onSubmit={handleVerifyOTP} className="auth-form">
            <p className="otp-info">
              We've sent a 6-digit OTP to <strong>{otpData.email}</strong>
            </p>

            <div className="form-group">
              <label htmlFor="otp-code">
                <FaCheck /> OTP Code
              </label>
              <input
                type="text"
                id="otp-code"
                value={otpData.otp}
                onChange={(e) =>
                  setOtpData({ ...otpData, otp: e.target.value })
                }
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                className="auth-input otp-input"
              />
            </div>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <button
              type="submit"
              className="auth-btn-primary"
              disabled={loading || otpResent}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <p className="auth-hint">
              Didn't receive OTP?{" "}
              <button
                type="button"
                className="tab-link"
                onClick={handleResendOTP}
                disabled={loading}
              >
                {otpResent ? "OTP Resent ✓" : "Resend OTP"}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
