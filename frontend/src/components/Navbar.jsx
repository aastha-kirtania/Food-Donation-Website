import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check login status on route change
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
    setDropdownOpen(false); // Close dropdown when navigating
  }, [location.pathname]);

  const handleSignOut = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon"></span>
          <span className="logo-text">ShareFood</span>
        </Link>

        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About Us</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/DonateFood" className="nav-link">Donate Food</Link>
        </nav>

        <div className="nav-actions">
          {user ? (
            <div className="account-menu">
              <button
                className="btn btn-outline account-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {user.name?.split(' ')[0]} ▼
              </button>

              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <strong>{user.name}</strong>
                    <small className="user-role">{user.role}</small>
                  </div>
                  <hr className="dropdown-divider" />
                  <Link to="/dashboard" className="dropdown-item">Dashboard</Link>
                  <Link to="/DonateFood" className="dropdown-item" style={{ color: '#ef4444', fontWeight: 'bold' }}>Donate Food ⚡</Link>
                  <hr className="dropdown-divider" />
                  <button onClick={handleSignOut} className="dropdown-item text-danger">Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline nav-login">Login</Link>
              <Link to="/DonateFood" className="btn btn-primary" style={{ backgroundColor: '#ef4444', borderColor: '#ef4444', fontWeight: 'bold' }}>Donate Food</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
