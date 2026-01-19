import React, { useEffect, useState } from 'react';
import { getProfile } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (user?.token) {
          const res = await getProfile(user.token);
          setProfile(res);
        }
      } catch (err) {
        setError('Erreur lors du chargement du profil');
      }
    };
    fetchProfile();
  }, [user]);

  if (error) return <div className="error-message">{error}</div>;
  if (!profile) return <div>Chargement du profil...</div>;

  return (
    <div className="profile-page">
      <h1>Mon profil</h1>
      <p><b>Email :</b> {profile.email}</p>
      <p><b>Rôle :</b> {profile.role}</p>
    </div>
  );
};

export default Profile;
