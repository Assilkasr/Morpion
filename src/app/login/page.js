"use client";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const result = await login(email, password);
    if (result.success) {
      router.push("/");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form onSubmit={handleSubmit} className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        <h2 className="card-title justify-center mb-4 text-pink-500">Login</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="form-control mb-4">
          <label className="label">
            <span className="label-text text-pink-500">Email</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input input-bordered text-pink-500"
            required
          />
        </div>
        <div className="form-control mb-4">
          <label className="label">
            <span className="label-text text-pink-500">Mot de passe</span>
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input input-bordered text-pink-500"
            required
          />
        </div>
        <div className="card-actions justify-center">
          <button type="submit" className="btn btn-primary">Connexion</button>
        </div>
      </form>
    </div>
  );
}
