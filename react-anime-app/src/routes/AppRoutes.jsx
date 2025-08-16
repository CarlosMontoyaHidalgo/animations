import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { routeConfig } from './routeConfig'
import NotFound from '../components/notFound/NotFound'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Renderizar rutas dinámicamente desde la configuración */}
      {routeConfig.map((route) => (
        <Route 
          key={route.path} 
          path={route.path} 
          element={route.element} 
        />
      ))}
      
      {/* Ruta 404 - debe ir al final */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
