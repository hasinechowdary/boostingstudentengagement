import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Opportunities from './pages/Opportunities'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'
import './styles.css'

function App(){
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <div className="brand">Boost Engagement</div>
          <div className="links">
            <Link to="/">Home</Link>
            <Link to="/opportunities">Opportunities</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </nav>
        <main className="main">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/opportunities" element={<Opportunities/>} />
            <Route path="/dashboard" element={<Dashboard/>} />
            <Route path="/admin" element={<Admin/>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App/>)
