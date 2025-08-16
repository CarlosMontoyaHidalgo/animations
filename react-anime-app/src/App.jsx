import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Navigation from './components/nav/Navigation'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <AppRoutes />
        </main>
      </div>
    </Router>
  )
}

export default App
