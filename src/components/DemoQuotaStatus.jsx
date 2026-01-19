import React, { useEffect, useState } from 'react';
import { getDemoQuotaStatus, resetDemoQuota } from '../services/api';

const DemoQuotaStatus = () => {
  const [quota, setQuota] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchQuota = async () => {
    setLoading(true);
    const data = await getDemoQuotaStatus();
    setQuota(data);
    setLoading(false);
  };

  const handleReset = async () => {
    await resetDemoQuota();
    setMessage('Quota réinitialisé !');
    fetchQuota();
  };

  useEffect(() => {
    fetchQuota();
  }, []);

  if (loading) return <div>Chargement du quota...</div>;

  return (
    <div style={{border: '1px solid #ccc', padding: 16, borderRadius: 8, maxWidth: 350}}>
      <h3>Quota d'analyses (demo)</h3>
      <p>Utilisations : {quota.used} / {quota.quota}</p>
      <p>Restantes : {quota.remaining}</p>
      <button onClick={handleReset} style={{marginTop: 8}}>Réinitialiser le quota</button>
      {message && <div style={{color: 'green', marginTop: 8}}>{message}</div>}
    </div>
  );
};

export default DemoQuotaStatus;
