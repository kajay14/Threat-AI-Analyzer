// Service API pour Threat Analyzer

import { API_BASE_URL } from '../config';

export const login = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
};

export const getThreats = async () => {
  const response = await fetch(`${API_BASE_URL}/threats`);
  return response.json();
};

export const analyzeFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: 'POST',
    body: formData,
  });
  return response.json();
};

export const register = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
};

export const getProfile = async (token) => {
  const response = await fetch(`${API_BASE_URL}/me`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};


// Obtenir le statut du quota demo
export const getDemoQuotaStatus = async () => {
  const response = await fetch(`${API_BASE_URL}/demo-quota-status`);
  return response.json();
};

// Réinitialiser le quota demo
export const resetDemoQuota = async () => {
  const response = await fetch(`${API_BASE_URL}/reset-demo-quota`, {
    method: 'POST',
  });
  return response.json();
};
