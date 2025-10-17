import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/KLH.LOGO.jpg'; // ✅ Correct relative path

function Navbar() {
  return (
    <header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '10px 20px', 
      backgroundColor: '#f5f7fa' // you can change this later
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img 
          src={logo} 
          alt="KLH Logo" 
          style={{ height: '45px', width: 'auto', borderRadius: '6px' }} 
        />
        <h1>KLH Lost & Found</h1>
      </div>
      <nav style={{ display: 'flex', gap: '15px' }}>
        <Link to="/home">Home</Link>
        <Link to="/post">Post Item</Link>
        <Link to="/my-claims">My Claims</Link>
        <Link to="/">Logout</Link>
      </nav>
    </header>
  );
}

export default Navbar;
