import { useState } from "react";
import Game from "./Game";
import { useAuth } from "../context/AuthContext";

export default function UserProfile({ user }) {
  const { refreshUser } = useAuth();
  const [gameMode, setGameMode] = useState(null);
  const [friendName, setFriendName] = useState("");
  const [friendExists, setFriendExists] = useState(null);
  const [error, setError] = useState("");
  const [showGame, setShowGame] = useState(false);

  const startGameWithBot = () => {
    setGameMode("bot");
    setShowGame(true);
  };

  const startGameWithFriend = () => {
    setGameMode("friend");
    setShowGame(false);
    setFriendName("");
    setFriendExists(null);
    setError("");
  };

  const checkFriend = async () => {
    setError("");
    if (!friendName.trim()) {
      setError("Veuillez entrer un nom");
      return;
    }
    try {
      const res = await fetch("/api/user/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: friendName.trim() }),
      });
      const data = await res.json();
      if (data.exists) {
        setFriendExists(data.user);
        setShowGame(true);
      } else {
        setFriendExists(null);
        setError("Utilisateur non trouvé");
      }
    } catch (err) {
      setError("Erreur lors de la vérification de l'utilisateur");
    }
  };

  const handleGameEnd = async (result) => {
    setShowGame(false);
    setGameMode(null);
    setFriendName("");
    setFriendExists(null);
    setError("");

    // Update stats for current user
    const res = await fetch("/api/user/update-stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, result }),
    });
    const data = await res.json();
    refreshUser(data.user);

    // If friend mode and loss, update friend's stats as well
    if (gameMode === "friend" && result === "loss") {
      // Current user lost, so friend won
      await fetch("/api/user/update-stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: friendExists.id, result: "win" }),
      });
    }
  };

  if (showGame) {
    return (
      <Game
        mode={gameMode}
        opponent={gameMode === "bot" ? "Bot" : friendName}
        onGameEnd={handleGameEnd}
      />
    );
  }

  return (
    <div className="text-center py-10">
      <h1 className="text-4xl font-bold mb-4 text-black">Bienvenue, {user.name}!</h1>
      <div className="card w-full max-w-md mx-auto bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="avatar mx-auto mb-4">
            <div className="w-24 rounded-full">
              <img src={user.avatar} alt="Avatar" />
            </div>
          </div>
          <h2 className="card-title justify-center text-black">{user.name}</h2>
          <p className="text-sm text-black">{user.email}</p>
          <div className="stats stats-vertical lg:stats-horizontal shadow mt-4">
            <div className="stat">
              <div className="stat-title text-black">Parties Jouées</div>
              <div className="stat-value text-black">{user.gamesPlayed || 0}</div>
            </div>
            <div className="stat">
              <div className="stat-title text-black">Victoires</div>
              <div className="stat-value text-black">{user.wins || 0}</div>
            </div>
            <div className="stat">
              <div className="stat-title text-black">Taux de Victoire</div>
              <div className="stat-value text-black">
                {user.gamesPlayed ? Math.round((user.wins / user.gamesPlayed) * 100) : 0}%
              </div>
            </div>
          </div>
          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary" onClick={startGameWithBot}>Jouer</button>
            <button className="btn btn-secondary" onClick={startGameWithFriend}>Jouer avec un ami</button>
          </div>
          {gameMode === "friend" && (
            <div className="mt-4">
              <input
                type="text"
                placeholder="Enter friend's name"
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                className="input input-bordered w-full max-w-xs text-pink-500"
              />
              <button className="btn btn-primary mt-2" onClick={checkFriend}>
                Commencer ! 🔥
              </button>
              {error && <p className="text-red-500 mt-2">{error}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
