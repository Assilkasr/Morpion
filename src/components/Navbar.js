"use client";

import Link from "next/link";
import DarkModeToggle from "./DarkModeToggle";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-900">
      <div className="text-xl font-bold">
        <Link href="/">Morpion X O</Link>
      </div>
      <div className="flex items-center gap-4">
        <DarkModeToggle />
        {isAuthenticated ? (
          <>
            <Link href="/dashboard" className="hover:underline">
              Dashboard
            </Link>
            <button onClick={handleLogout} className="hover:underline">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:underline">
              Connexion
            </Link>
            <Link href="/register" className="hover:underline">
              Registrer
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
