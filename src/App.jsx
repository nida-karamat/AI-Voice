import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './pages/Home';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/use-cases" element={<div>Use Cases</div>} />
        <Route path="/meet-hires" element={<div>Meet the Hires</div>} />
        <Route path="/how-it-works" element={<div>How It Works</div>} />
        <Route path="/integrations" element={<div>Integrations</div>} />
        <Route path="/results" element={<div>Results</div>} />
        <Route path="/book-demo" element={<div>Book a Demo</div>} />
        <Route path="/live-demo" element={<div>Try Live Demo</div>} />
      </Routes>
    </Router>
  )
}

export default App;
