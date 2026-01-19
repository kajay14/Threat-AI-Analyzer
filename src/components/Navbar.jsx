import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/logo.png';

const Navbar = ({ toggleSidebar, isHomePage }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <nav className="navbar flex items-center gap-2 px-6 py-3 shadow-sm rounded-b-xl" style={{ background: 'var(--primary)', color: 'var(--text)' }}>
      <Link to="/" className="navbar-logo mr-4 transition-transform hover:scale-105 active:scale-95">
        <img src={logo} alt="Threat AI Logo" className="h-10" />
      </Link>
      <div style={{ flex: 1 }} />
      <Link to="/" className={`navbar-btn ${location.pathname === '/' ? 'active' : ''}`}>Accueil</Link>
      <Link
        to={isAuthenticated ? "/analyze" : "#"}
        className={`navbar-btn ${location.pathname === '/analyze' ? 'active' : ''} ${!isAuthenticated ? 'navbar-btn-disabled' : ''}`}
        tabIndex={!isAuthenticated ? -1 : 0}
        aria-disabled={!isAuthenticated}
        onClick={e => { if (!isAuthenticated) e.preventDefault(); }}
      >Nouvelle analyse</Link>
      <Link to="/report" className={`navbar-btn ${location.pathname === '/report' ? 'active' : ''}`}>Reports</Link>
      <Link to="/about" className={`navbar-btn ${location.pathname === '/about' ? 'active' : ''}`}>À propos</Link>
      {!isAuthenticated ? (
        <Link to="/login" className="navbar-btn ml-4">Connexion</Link>
      ) : (
        <Link to="/profile" className="navbar-btn ml-4">Profil</Link>
      )}
    </nav>
  );
};

export default Navbar;
