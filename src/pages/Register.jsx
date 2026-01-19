import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { register as apiRegister } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    try {
      const res = await apiRegister(email, password);
      if (res.user) {
        login(res.user);
        setSuccess(true);
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        setError('Erreur lors de l’inscription');
      }
    } catch (err) {
      setError('Erreur de connexion');
    }
  };

  return (
    <div className="register-page bg-gradient-to-br from-blue-900 via-blue-700 to-blue-400 min-h-screen flex items-center justify-center">
      <div className="login-card bg-white/90 rounded-2xl shadow-2xl p-10 w-full max-w-md animate-fadeIn">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Threat Analyzer Logo" className="h-16 drop-shadow-lg" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-800">Inscription</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="form-input w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none transition" />
          <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required className="form-input w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none transition" />
          <button type="submit" className="btn-primary w-full py-3 text-lg rounded-lg transition hover:bg-blue-700">S’inscrire</button>
        </form>
        {error && <div className="error-message bg-red-100 text-red-700 rounded-lg px-4 py-2 mt-4 text-center animate-shake">{error}</div>}
        {success && <div className="success-message bg-green-100 text-green-700 rounded-lg px-4 py-2 mt-4 text-center animate-fadeIn">Inscription réussie !</div>}
        <div className="mt-4 text-center">
          <Link to="/login" className="text-blue-600 hover:underline font-medium">Déjà un compte ? Se connecter</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
