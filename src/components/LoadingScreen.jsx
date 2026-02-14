import React, { useState, useEffect } from "react";
import "./LoadingScreen.css";

const LoadingScreen = ({ isVisible = true }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 30; // Random increment for natural feel
      });
    }, 150);

    return () => clearInterval(interval);
  }, [isVisible]);

  // Reset progress when visibility changes back to true
  useEffect(() => {
    if (isVisible) {
      setProgress(0);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  const circleProgress = Math.min(Math.round(progress), 100);

  return (
    <div className="loading-overlay">
      <div className="loading-box">
        <p className="loading-title">Loading</p>
        <div className="loading-circle">
          <p className="loading-count">
            <span id="loadingNumber">{circleProgress}</span>%
          </p>
          <svg className="loading-svg" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              className="loading-circle-bg"
              style={{
                strokeDasharray: `${2.83 * circleProgress} 283`,
              }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
