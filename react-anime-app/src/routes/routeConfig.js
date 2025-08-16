import React from 'react'
import Home from '../pages/home/home'
import Animations from '../pages/animations/Animations'
import Gallery from '../pages/gallery/Gallery'

// Configuración de rutas
export const routeConfig = [
  {
    path: '/',
    element: <Home />,
    title: 'Home',
    description: 'Página principal de la aplicación'
  },
  {
    path: '/animations',
    element: <Animations />,
    title: 'Animations',
    description: 'Galería interactiva de animaciones'
  },
  {
    path: '/gallery',
    element: <Gallery />,
    title: 'Gallery',
    description: 'Showcase de efectos de animación'
  }
]

// Rutas públicas (sin autenticación)
export const publicRoutes = routeConfig

// Rutas privadas (con autenticación) - para futuro uso
export const privateRoutes = [
  // Aquí puedes agregar rutas que requieren autenticación
  // {
  //   path: '/dashboard',
  //   element: <Dashboard />,
  //   title: 'Dashboard',
  //   description: 'Panel de administración'
  // }
]

// Obtener información de una ruta por path
export const getRouteByPath = (path) => {
  return routeConfig.find(route => route.path === path)
}

// Obtener todas las rutas para navegación
export const getNavigationRoutes = () => {
  return routeConfig.map(route => ({
    path: route.path,
    title: route.title
  }))
}
