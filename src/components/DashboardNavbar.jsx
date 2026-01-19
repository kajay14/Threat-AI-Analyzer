import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/logo.png';
import { FaUserCircle, FaSignOutAlt, FaUser } from 'react-icons/fa';

const DashboardNavbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  // Fermer le menu si clic en dehors
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="dashboard-navbar flex items-center justify-between px-8 py-3 bg-white/95 shadow-md fixed top-0 left-0 w-full z-40">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Threat Analyzer Logo" className="h-10 drop-shadow-lg" />
        <span style={{ fontWeight: 800, fontSize: 22, letterSpacing: 1, color: 'var(--primary-light)', textShadow: '0 2px 8px #0002' }}>
          Threat Analyzer
        </span>
      </div>
      <div className="relative" ref={dropdownRef}>
        <button className="user-btn flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 font-semibold" onClick={() => setOpen(v => !v)}>
          <FaUserCircle size={28} />
          <span className="hidden md:inline">{user?.email || 'Utilisateur'}</span>
        </button>
        {open && (
          <div className="user-dropdown absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-blue-100 animate-fadeIn z-50">
            <div className="px-4 py-3 border-b border-blue-50 flex items-center gap-2">
              <FaUser className="text-blue-400" />
              <div>
                <div className="font-bold text-blue-900">{user?.email || 'Utilisateur'}</div>
                <div className="text-xs text-blue-500">Connecté</div>
              </div>
            </div>
            <button className="w-full flex items-center gap-2 px-4 py-3 text-left text-red-600 hover:bg-blue-50 font-semibold rounded-b-xl" onClick={logout}>
              <FaSignOutAlt /> Se déconnecter
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default DashboardNavbar;
