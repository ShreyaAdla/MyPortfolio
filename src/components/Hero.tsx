import React, { useEffect, useRef } from 'react';
import { ParticleCanvas } from '../utils/canvas-background';

interface HeroProps {
  isDark: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleCanvasRef = useRef<ParticleCanvas | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      particleCanvasRef.current = new ParticleCanvas(canvasRef.current);
      particleCanvasRef.current.setTheme(isDark);
    }
    return () => {
      if (particleCanvasRef.current) {
        particleCanvasRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (particleCanvasRef.current) {
      particleCanvasRef.current.setTheme(isDark);
    }
  }, [isDark]);

  return (
    <div className="hero-tile-container">
      {/* Interactive canvas running inside the tile */}
      <canvas ref={canvasRef} className="hero-tile-canvas" />
      <div className="hero-tile-glow" />
      
      <div className="hero-tile-content">
        <div className="hero-tile-badge">
          <span>Enterprise Engineering</span>
          <span className="hero-tile-pulse" />
        </div>

        <h1 className="hero-tile-title">
          Full Stack <br />
          Developer
        </h1>
        
        <h2 className="hero-tile-subtitle">
          Java & Cloud Specialist
        </h2>

        <p className="hero-tile-description">
          Designing microservices, Apache Kafka stream channels, and EKS deployments for scalable systems.
        </p>
      </div>
    </div>
  );
};
