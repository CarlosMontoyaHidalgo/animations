import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            ✨ Anime.js Gallery
          </h1>
          <p className="hero-subtitle">
            Explore beautiful animations powered by Anime.js and React
          </p>
          <div className="hero-description">
            <p>
              Discover different animation techniques, from simple transitions to complex
              interactive experiences. Perfect for learning and experimenting with modern
              web animations.
            </p>
          </div>
          
          <div className="hero-buttons">
            <Link to="/animations" className="cta-button primary">
              🚀 Explore Animations
            </Link>
            <Link to="/gallery" className="cta-button secondary">
              🎨 View Gallery
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-elements">
            <div className="floating-item item-1">💫</div>
            <div className="floating-item item-2">🎯</div>
            <div className="floating-item item-3">⚡</div>
            <div className="floating-item item-4">🌟</div>
            <div className="floating-item item-5">🔥</div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2>What You'll Find Here</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎮</div>
            <h3>Interactive Animations</h3>
            <p>Click, drag, and interact with animated elements</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Beautiful Effects</h3>
            <p>Smooth transitions, bounces, spins, and more</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>High Performance</h3>
            <p>Optimized animations using Anime.js library</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Works perfectly on all devices and screen sizes</p>
          </div>
        </div>
      </div>

      <div className="tech-section">
        <h2>Built With</h2>
        <div className="tech-stack">
          <div className="tech-item">
            <span className="tech-logo">⚛️</span>
            <span className="tech-name">React</span>
          </div>
          <div className="tech-item">
            <span className="tech-logo">🎭</span>
            <span className="tech-name">Anime.js</span>
          </div>
          <div className="tech-item">
            <span className="tech-logo">⚡</span>
            <span className="tech-name">Vite</span>
          </div>
          <div className="tech-item">
            <span className="tech-logo">🎨</span>
            <span className="tech-name">CSS3</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home