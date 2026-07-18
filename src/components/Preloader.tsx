import React from 'react';

interface PreloaderProps {
  isFading: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ isFading }) => {
  return (
    <div className={`preloader-overlay ${isFading ? 'preloader-fade-out' : ''}`}>
      {/* Gemini color wave glow mesh */}
      <div className="preloader-glow" />
      
      {/* Animated Cloud Mesh Node / Distributed System SVG */}
      <div className="preloader-node-wrapper">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="preloader-node-icon"
        >
          {/* Outer connected ring */}
          <path d="M12 3L4 12L12 21L20 12Z" className="node-edge-outer" />
          
          {/* Inner system links */}
          <path d="M12 3V21" className="node-link-vertical" />
          <path d="M4 12H20" className="node-link-horizontal" />
          
          {/* Concentric central orbit loops representing Kafka events */}
          <circle cx="12" cy="12" r="5" strokeDasharray="3 3" className="node-orbit" />

          {/* Vertex circles (distributed system database nodes) */}
          <circle cx="12" cy="3" r="2" fill="currentColor" className="node-vertex node-vertex-top" />
          <circle cx="12" cy="21" r="2" fill="currentColor" className="node-vertex node-vertex-bottom" />
          <circle cx="4" cy="12" r="2" fill="currentColor" className="node-vertex node-vertex-left" />
          <circle cx="20" cy="12" r="2" fill="currentColor" className="node-vertex node-vertex-right" />
          
          {/* Main central processor core */}
          <circle cx="12" cy="12" r="2.5" fill="currentColor" className="node-core" />
        </svg>
      </div>

      {/* Subtitle brand reveal */}
      <div className="preloader-title-wrapper">
        <span className="preloader-title">Meet Shreya Adla</span>
        <span className="preloader-subtitle">Full Stack & Cloud Engineer</span>
      </div>

      {/* Subtle loader line */}
      <div className="preloader-line-container">
        <div className="preloader-line" />
      </div>
    </div>
  );
};
export default Preloader;
