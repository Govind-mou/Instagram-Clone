import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const nav = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout && onLogout();
    nav('/login');
  };
  return (
    <nav className="nav">
      <div>
        <Link to="/">InstaClone</Link>
      </div>
      <div>
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/create">Create</Link>
            <Link to="/profile">Profile</Link>
            <button style={{marginLeft:12}} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
