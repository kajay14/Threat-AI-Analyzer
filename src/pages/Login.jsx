import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { useAuth } from '../contexts/AuthContext';
import { login as apiLogin } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await apiLogin(email, password);
      if (res.user) {
        login(res.user);
        navigate('/dashboard');
      } else if (res.detail) {
        setError(res.detail);
      } else {
        setError('Identifiants invalides');
      }
    } catch (err) {
      setError('Erreur de connexion');
    }
  };

  return (
    <div className="login-page bg-gradient-to-br from-blue-900 via-blue-700 to-blue-400 min-h-screen flex items-center justify-center">
      <div className="login-card bg-white/90 rounded-2xl shadow-2xl p-10 w-full max-w-md animate-fadeIn">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Threat Analyzer Logo" className="h-16 drop-shadow-lg" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-800">Connexion</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="form-input w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none transition" />
          <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required className="form-input w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none transition" />
          <button type="submit" className="btn-primary w-full py-3 text-lg rounded-lg transition hover:bg-blue-700">Se connecter</button>
        </form>
        {error && <div className="error-message bg-red-100 text-red-700 rounded-lg px-4 py-2 mt-4 text-center animate-shake">{error}</div>}
        <div className="mt-6 text-center text-gray-500 text-sm">Démo : <span className="font-mono">admin@demo.com / demo123</span></div>
        <div className="mt-4 text-center">
          <Link to="/register" className="text-blue-600 hover:underline font-medium">Créer un compte</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
