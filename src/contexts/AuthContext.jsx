import React, { createContext, useContext, useState, useEffect } from 'react';

// Contexte d'authentification
const AuthContext = createContext();

// Hook personnalisé pour utiliser le contexte d'authentification
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

// Provider d'authentification
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Vérifier si l'utilisateur est connecté au démarrage
  useEffect(() => {
    const checkAuthStatus = () => {
      const savedUser = localStorage.getItem('threatAI_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (error) {
          console.error('Erreur lors de la récupération des données utilisateur:', error);
          localStorage.removeItem('threatAI_user');
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  // Fonction de connexion
  const login = async (userData) => {
    try {
      setUser(userData);
      localStorage.setItem('threatAI_user', JSON.stringify(userData));
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
    }
  };

  // Fonction de déconnexion
  const logout = () => {
    setUser(null);
    localStorage.removeItem('threatAI_user');
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
