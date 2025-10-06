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
    <div className="flex justify-center items-center min-h-screen">
      <form onSubmit={handleSubmit} className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        <h2 className="card-title justify-center mb-4 text-pink-500">Registrer</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="form-control mb-4">
          <label className="label">
            <span className="label-text text-pink-500">Nom</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input input-bordered text-pink-500"
            required
          />
        </div>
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
        <div className="form-control mb-4">
          <label className="label">
            <span className="label-text text-pink-500">Genre</span>
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === "male"}
                onChange={() => setGender("male")}
                className="radio text-pink-500"
              />
              <span>Homme</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === "female"}
                onChange={() => setGender("female")}
                className="radio text-pink-500"
              />
              <span>Femme</span>
            </label>
          </div>
        </div>
        <div className="card-actions justify-center">
          <button type="submit" className="btn btn-primary">Registrer</button>
        </div>
      </form>
    </div>
  );
}
