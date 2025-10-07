"use client";

import Link from "next/link";
import DarkModeToggle from "./DarkModeToggle";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center p-4 bg-base-200 text-base-content shadow-sm">
      <div className="text-xl font-bold">
        <Link href="/" className="hover:opacity-80">Morpion X O</Link>
      </div>

      <div className="flex items-center gap-4">
        <DarkModeToggle />
        {isAuthenticated ? (
          <>
            <Link href="/dashboard" className="link link-hover">
              Dashboard
            </Link>
            <button onClick={logout} className="link link-hover">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="link link-hover">
              Connexion
            </Link>
            <Link href="/register" className="link link-hover">
              Inscription
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
