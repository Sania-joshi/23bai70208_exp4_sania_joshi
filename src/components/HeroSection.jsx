import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./HeroSection.css";

const HeroSection = () => {
  const { state } = useContext(AppContext);

  return (
    <div className="hero-container">
      <div className="hero-card">
        <div className="hero-content">
          <div className="hero-header">
            <h1 className="hero-title">Experiment-4: State Management & Performance</h1>
          </div>

          <div className="hero-info-grid">
            <div className="info-card">
              <div className="info-label">Developer</div>
              <div className="info-value">Sania Joshi</div>
            </div>

            <div className="info-card">
              <div className="info-label">Theme Mode</div>
              <div className="info-value">{state.theme}</div>
            </div>

            <div className="info-card">
              <div className="info-label">Status</div>
              <div className="info-value">Active</div>
            </div>
          </div>

          <div className="features-section">
            <h3 className="section-title">Aim</h3>
            <p className="section-text">
              Implement global state management using Context API, structured updates using useReducer, and performance optimization using useMemo.
            </p>

            <h3 className="section-title">Objective</h3>
            <p className="section-text">
              Build a multi-page React app with optimized performance and modern glassmorphic UI design.
            </p>

            <div className="features-list">
              <h3 className="section-title">Key Features Implemented</h3>
              <div className="features-grid">
                <div className="feature-item">
                  <span className="feature-icon">📍</span>
                  <span className="feature-text">React Router (3+ Pages)</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🌐</span>
                  <span className="feature-text">useContext API</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">⚡</span>
                  <span className="feature-text">useReducer (3+ Actions)</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🚀</span>
                  <span className="feature-text">useMemo Optimization</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🎨</span>
                  <span className="feature-text">Glassmorphic Design</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📱</span>
                  <span className="feature-text">Responsive Layout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;