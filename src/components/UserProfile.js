import { useState } from "react";
import Game from "./Game";
import { useAuth } from "../context/AuthContext";

export default function UserProfile({ user }) {
  const { refreshUser } = useAuth();
  const [gameId, setGameId] = useState(null);
  const [showJoin, setShowJoin] = useState(false);      // <-- contrôle d’affichage
  const [joinGameId, setJoinGameId] = useState("");     // <-- juste la valeur du champ
  const [error, setError] = useState("");
  const [mode, setMode] = useState(null);
  const [loading, setLoading] = useState(false);

  const createGame = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/game/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerX: user.id }),
      });
      const data = await res.json();
      if (res.ok) {
        setGameId(data.game.id);
        setMode("multiplayer");
      } else setError(data.error || "Erreur lors de la création");
    } catch {
      setError("Failed to create game");
    } finally {
      setLoading(false);
    }
  };

  const joinGame = async () => {
    setError("");
    if (!joinGameId.trim()) {
      setError("Enter game ID");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/game/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameId: joinGameId.trim(), playerO: user.id }),
      });
      const data = await res.json();
      if (res.ok) {
        setGameId(data.game.id);
        setMode("multiplayer");
        setShowJoin(false);
        setJoinGameId("");
      } else setError(data.error || "Erreur lors de la jointure");
    } catch {
      setError("Failed to join game");
    } finally {
      setLoading(false);
    }
  };

  const startGameWithBot = () => {
    setMode("bot");
    setGameId(null);
  };

  const handleGameEnd = async (result) => {
    setGameId(null);
    setMode(null);
    const res = await fetch("/api/user/update-stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, result }),
    });
    const data = await res.json();
    refreshUser(data.user);
  };

  if (gameId || mode === "bot") {
    return <Game gameId={gameId} user={user} mode={mode} onGameEnd={handleGameEnd} />;
  }

  return (
    <div className="text-center py-10">
      {/* titres: pas de text-black */}
      <h1 className="text-4xl font-bold mb-4 text-base-content">
        Bienvenue, {user.name}!
      </h1>

      <div className="card w-full max-w-md mx-auto bg-base-100 text-base-content shadow-xl">
        <div className="card-body">
          <div className="avatar mx-auto mb-4">
            <div className="w-24 rounded-full">
              <img src={user.avatar} alt="Avatar" />
            </div>
          </div>

          <h2 className="card-title justify-center">{user.name}</h2>
          <p className="text-sm opacity-80">{user.email}</p>

          <div className="stats stats-vertical lg:stats-horizontal shadow mt-4 bg-base-200 text-base-content">
            <div className="stat">
              <div className="stat-title">Parties Jouées</div>
              <div className="stat-value">{user.gamesPlayed || 0}</div>
            </div>
            <div className="stat">
              <div className="stat-title">Victoires</div>
              <div className="stat-value">{user.wins || 0}</div>
            </div>
            <div className="stat">
              <div className="stat-title">Taux de Victoire</div>
              <div className="stat-value">
                {user.gamesPlayed ? Math.round((user.wins / user.gamesPlayed) * 100) : 0}%
              </div>
            </div>
          </div>

          <div className="card-actions justify-center mt-4">
            <button className="btn btn-soft btn-primary" onClick={startGameWithBot} disabled={loading}>
              Jouer
            </button>
            <button className="btn btn-soft btn-secondary" onClick={createGame} disabled={loading}>
              Créer une partie
            </button>
            <button className="btn btn-soft btn-accent" onClick={() => setShowJoin((v) => !v)} disabled={loading}>
              Rejoindre une partie
            </button>
          </div>

          {showJoin && (
            <div className="mt-4">
              <input
                type="text"
                placeholder="Enter game ID"
                value={joinGameId}
                onChange={(e) => setJoinGameId(e.target.value)}
                className="input input-bordered w-full max-w-xs"
              />
              <button className="btn btn-primary mt-2" onClick={joinGame} disabled={loading}>
                Rejoindre
              </button>
              {error && <p className="text-error mt-2">{error}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
