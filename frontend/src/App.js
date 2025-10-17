import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PostItem from './pages/PostItem';
import MyClaims from './pages/Myclaims';
import Login from './pages/Login';
import './index.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/post" element={<PostItem />} />
        <Route path="/my-claims" element={<MyClaims />} />
      </Routes>
    </Router>
  );
}

export default App;
