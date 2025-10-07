"use client";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function Register() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("male");
  const [error, setError] = useState("");
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const result = await register(email, password, name, gender);
    if (result.success) {
      router.push("/");
    } else {
      setError(result.error);
    }
  };

  return (
    <form
    onSubmit={handleSubmit}
    className="min-h-screen flex items-center justify-center ">
    <div className="card w-full max-w-md bg-base-100 shadow-xl p-6 ">
      <h2 className="card-title justify-center mb-6 text-pink-500 text-2xl">
        Register
      </h2>
  
      {error && (
        <p className="text-error text-center mb-4 font-medium">{error}</p>
      )}
  
      {/* Nom */}
      <div className="form-control mb-4">
        <label className="label">
          <span className="label-text text-pink-500 font-medium">Nom</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input input-bordered w-full text-base-content"
          placeholder="Entrez votre nom"
          required
        />
      </div>
  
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
      <div className="form-control mb-4">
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
  
      {/* Genre */}
      <div className="form-control mb-6">
        <label className="label">
          <span className="label-text text-pink-500 font-medium">Genre</span>
        </label>
        <div className="flex justify-center gap-8 mt-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={gender === "male"}
              onChange={() => setGender("male")}
              className="radio radio-secondary"
            />
            <span className="text-base-content">Homme</span>
          </label>
  
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={gender === "female"}
              onChange={() => setGender("female")}
              className="radio radio-secondary"
            />
            <span className="text-base-content">Femme</span>
          </label>
        </div>
      </div>
  
      {/* Bouton */}
      <div className="card-actions justify-center">
        <button type="submit" className="btn btn-soft btn-primary w-full">
          Register
        </button>
      </div>
    </div>
  </form>
  
  );
}
