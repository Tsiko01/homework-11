import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/PlanetDetails'
import PlanetDetails from './pages/PlanetDetails'
import './App.css'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planet/:name" element={<PlanetDetails />} />
        <Route path="/planet/:name/:section" element={<PlanetDetails />} />
      </Routes>
    </Router>
  )
}

export default App
 











