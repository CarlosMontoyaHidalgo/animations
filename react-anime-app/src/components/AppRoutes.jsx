import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/home/home'
import Animations from '../pages/animations/Animations'
import Gallery from '../pages/gallery/Gallery'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/animations" element={<Animations />} />
      <Route path="/gallery" element={<Gallery />} />
      {/* Ruta 404 - página no encontrada */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

// Componente simple para 404
const NotFound = () => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '60vh',
      textAlign: 'center',
      color: '#f7df1e'
    }}>
      <h1 style={{ fontSize: '4rem', margin: '0' }}>404</h1>
      <h2 style={{ fontSize: '2rem', margin: '10px 0' }}>Página no encontrada</h2>
      <p style={{ fontSize: '1.2rem', color: '#ccc' }}>
        La página que buscas no existe
      </p>
      <a 
        href="/" 
        style={{ 
          marginTop: '20px', 
          padding: '12px 24px', 
          background: '#f7df1e', 
          color: '#1a1a1a', 
          textDecoration: 'none', 
          borderRadius: '8px',
          fontWeight: 'bold'
        }}
      >
        🏠 Volver al inicio
      </a>
    </div>
  )
}

export default AppRoutes
