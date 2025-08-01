import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      padding: '10px 20px',
      background: '#ff6347',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h2 style={{ color: '#fff' }}>Foody 🍽️</h2>
      <div>
        <Link to="/" style={{ margin: '0 10px', color: '#fff', textDecoration: 'none' }}>Home</Link>
        <Link to="/meals" style={{ margin: '0 10px', color: '#fff', textDecoration: 'none' }}>Meals</Link>
      </div>
    </nav>
  );
};

export default Navbar;
