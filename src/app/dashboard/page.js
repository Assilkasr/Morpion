'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { user, refreshUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({ name: '', gender: '', avatar: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      });
      const data = await res.json();
      if (res.ok) {
        setProfile(data);
      } else {
        setError(data.error || 'Failed to load profile');
      }
    } catch {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditData({
      name: profile.user.name || '',
      gender: profile.user.gender || '',
      avatar: profile.user.avatar || '',
    });
    setEditMode(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/user/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          ...editData,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        refreshUser(data.user);
        setProfile(prev => ({ ...prev, user: data.user }));
        setEditMode(false);
      } else {
        setError(data.error || 'Failed to update profile');
      }
    } catch {
      setError('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-error">{error}</div>;
  }

  if (!profile) {
    return <div className="text-center py-10">No data</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard</h1>

      {/* Profile Section */}
      <div className="card bg-base-100 shadow-xl mb-6">
        <div className="card-body">
          <h2 className="card-title">Profil</h2>
          <div className="flex items-center space-x-4">
            <div className="avatar">
              <div className="w-16 rounded-full">
                <img src={profile.user.avatar} alt="Avatar" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold">{profile.user.name}</h3>
              <p className="text-sm opacity-75">{profile.user.email}</p>
            </div>
          </div>
          <div className="card-actions justify-end">
            <button className="btn btn-primary" onClick={handleEdit}>
              Éditer
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="card bg-base-100 shadow-xl mb-6">
        <div className="card-body">
          <h2 className="card-title">Stats</h2>
          <div className="stats stats-vertical lg:stats-horizontal">
            <div className="stat">
              <div className="stat-title">Parties Jouées</div>
              <div className="stat-value">{profile.stats.gamesPlayed}</div>
            </div>
            <div className="stat">
              <div className="stat-title">Victoires</div>
              <div className="stat-value">{profile.stats.wins}</div>
            </div>
            <div className="stat">
              <div className="stat-title">% de Victoire</div>
              <div className="stat-value">{profile.stats.winPercentage}%</div>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-lg font-semibold">Game IDs:</h3>
            <div className="flex flex-wrap gap-2">
              {profile.stats.gameIds.map(id => (
                <span key={id} className="badge badge-outline">{id}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* History Section */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Historique des Matchs</h2>
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Adversaire</th>
                  <th>Symbole</th>
                  <th>Niveau</th>
                  <th>Résultat</th>
                  <th>Game ID</th>
                </tr>
              </thead>
              <tbody>
                {profile.history.map((match, index) => (
                  <tr key={index}>
                    <td>{match.date}</td>
                    <td>{match.opponent}</td>
                    <td>{match.symbol}</td>
                    <td>{match.level}</td>
                    <td>{match.result}</td>
                    <td>{match.gameId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editMode && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Éditer le Profil</h3>
            <div className="py-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Nom</span>
                </label>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="input input-bordered"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Genre</span>
                </label>
                <select
                  value={editData.gender}
                  onChange={(e) => setEditData({ ...editData, gender: e.target.value })}
                  className="select select-bordered"
                >
                  <option value="">Sélectionner</option>
                  <option value="Homme">Homme</option>
                  <option value="Femme">Femme</option>
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Avatar</span>
                </label>
                <select
                  value={editData.avatar}
                  onChange={(e) => setEditData({ ...editData, avatar: e.target.value })}
                  className="select select-bordered"
                >
                  <option value="/boy.svg">Garçon</option>
                  <option value="/girl.svg">Fille</option>
                </select>
              </div>
            </div>
            <div className="modal-action">
              <button className="btn" onClick={() => setEditMode(false)}>
                Annuler
              </button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? 'Sauvegarde...' : 'Sauvegarder'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
