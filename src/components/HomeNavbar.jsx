import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const HomeNavbar = () => {
  return (
    <nav className="home-navbar flex items-center justify-between px-8 py-4 bg-white/90 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Threat Analyzer Logo" className="h-10 drop-shadow-lg" />
        <span className="font-bold text-xl text-blue-900 tracking-wide">Threat Analyzer</span>
      </div>
      <div className="flex gap-6 items-center">
        <a href="#accueil" className="home-navbar-btn">Accueil</a>
        <a href="#fonctionnalites" className="home-navbar-btn">Fonctionnalité</a>
        <a href="#apropos" className="home-navbar-btn">À propos</a>
        <a href="#contact" className="home-navbar-btn">Contact</a>
        <Link to="/login" className="home-navbar-btn home-navbar-btn-cta ml-4">Connexion</Link>
      </div>
    </nav>
  );
};

export default HomeNavbar;
