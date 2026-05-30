import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = ({ onNavigate }) => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'AI-Powered Resume Builder';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[index]);
        setIndex(prev => prev + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [index, fullText]);

  return (
    <section className="hero">
      <div className="hero-content container">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="typing-text">{displayedText}</span>
            <span className="cursor">_</span>
          </h1>
          
          <p className="hero-subtitle fade-in">
            Create professional resumes instantly with AI assistance
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">⚡</span>
              <span>AI-Powered Summaries</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎨</span>
              <span>Modern Templates</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📄</span>
              <span>PDF Export</span>
            </div>
          </div>

          <div className="hero-buttons">
            <button 
              className="gradient-btn scale-in"
              onClick={() => onNavigate('builder')}
            >
              Build Your Resume
            </button>
            <button
              className="neon-btn scale-in"
              type="button"
              onClick={() => {
                const el = document.getElementById('templates');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              Explore Templates
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow-ball glow-ball-1"></div>
          <div className="glow-ball glow-ball-2"></div>
          <div className="glow-ball glow-ball-3"></div>
          <div className="resume-card glass-light">
            <div className="card-line"></div>
            <div className="card-line"></div>
            <div className="card-line short"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
