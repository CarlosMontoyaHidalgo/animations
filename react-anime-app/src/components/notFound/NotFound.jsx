import React from 'react'
import { Link } from 'react-router-dom'
import './NotFound.css'

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="error-animation">
          <span className="error-number">4</span>
          <span className="error-emoji">😵</span>
          <span className="error-number">4</span>
        </div>
        
        <h1 className="error-title">¡Ups! Página no encontrada</h1>
        
        <p className="error-description">
          Parece que la página que buscas se ha perdido en el espacio.
          No te preocupes, ¡podemos llevarte de vuelta al inicio!
        </p>
        
        <div className="error-actions">
          <Link to="/" className="btn-home">
            🏠 Volver al inicio
          </Link>
          <Link to="/animations" className="btn-animations">
            🎭 Ver animaciones
          </Link>
        </div>
        
        <div className="floating-elements">
          <div className="floating-item">⭐</div>
          <div className="floating-item">🌟</div>
          <div className="floating-item">✨</div>
          <div className="floating-item">💫</div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
