import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getNavigationRoutes } from '../../routes/routeConfig'
import './Navigation.css'

const Navigation: React.FC = () => {
  const location = useLocation()
  
  // Obtener rutas dinámicamente desde la configuración
  const routes = getNavigationRoutes()

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/animations', label: 'Animations', icon: '🎭' },
    { path: '/gallery', label: 'Gallery', icon: '🎨' }
  ]

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/" className="brand-link">
            <span className="brand-icon">✨</span>
            <span className="brand-text">Anime.js</span>
          </Link>
        </div>
        
        <div className="nav-menu">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
