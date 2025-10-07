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
    <div className="min-h-screen flex items-center justify-center ">
  <form
    onSubmit={handleSubmit}
    className="card w-full max-w-md bg-base-100 shadow-xl p-6"
  >
    <h2 className="card-title justify-center mb-6 text-pink-500 text-2xl">
      Connexion
    </h2>

    {error && (
      <p className="text-error text-center mb-4 font-medium">{error}</p>
    )}

    {/* Email */}
    <div className="form-control mb-4">
      <label className="label">
        <span className="label-text text-pink-500 font-medium">Email</span>
      </label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input input-bordered w-full text-base-content"
        placeholder="exemple@email.com"
        required
      />
    </div>

    {/* Mot de passe */}
    <div className="form-control mb-6">
      <label className="label">
        <span className="label-text text-pink-500 font-medium">
          Mot de passe
        </span>
      </label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input input-bordered w-full text-base-content"
        placeholder="********"
        required
      />
    </div>

    {/* Bouton */}
    <div className="card-actions justify-center">
      <button type="submit" className="btn btn-soft btn-primary w-full">
        Connexion
      </button>
    </div>
  </form>
</div>

  );
}
