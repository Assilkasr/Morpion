"use client";

import { useAuth } from "../context/AuthContext";
import UserProfile from "../components/UserProfile";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated && user) {
    return <UserProfile user={user} />;
  }

  return (
    <div className="text-center py-10">
      <h1 className="text-4xl font-bold mb-4">Bienvenue à X O</h1>
      <p className="text-lg mb-8">
        tic-tac-toe 🔥
      </p>
      <div className="flex justify-center gap-4">
        <button className="btn btn-soft btn-primary">Jouer</button>
        <button className="btn btn-soft btn-secondary">Jouer avec un ami</button>
      </div>
    </div>
  );
}
