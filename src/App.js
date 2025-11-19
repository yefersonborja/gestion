import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import RiskDashboard from './pages/RiskDashboard';
import CaptureKnowledge from './pages/CaptureKnowledge';
import SearchRepository from './pages/SearchRepository';

const Navbar = () => (
  <nav className="bg-gray-800 p-4">
    <div className="container mx-auto flex justify-between">
      <Link to="/" className="text-white text-lg">Knowledge Transfer</Link>
      <div>
        <Link to="/" className="text-gray-300 hover:text-white px-3">Dashboard</Link>
        <Link to="/capture" className="text-gray-300 hover:text-white px-3">Capture</Link>
        <Link to="/search" className="text-gray-300 hover:text-white px-3">Search</Link>
      </div>
    </div>
  </nav>
);

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<RiskDashboard />} />
        <Route path="/capture" element={<CaptureKnowledge />} />
        <Route path="/search" element={<SearchRepository />} />
      </Routes>
    </Router>
  );
};

export default App;
