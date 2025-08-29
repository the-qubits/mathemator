import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Generator from './pages/Generator'

import Footer from './components/Footer'

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Simple background */}
      <div className="fixed inset-0 -z-10 bg-bg-primary" />

      {/* Main content */}
      <div className="relative z-10">
        <Navbar />
        
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generator" element={<Generator />} />
            {/* <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} /> */}
          </Routes>
        </main>
        
        <Footer />
      </div>
    </div>
  )
}

export default App
