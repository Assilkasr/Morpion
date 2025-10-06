"use client";

import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Always default to light mode
    setIsDark(false);
    document.documentElement.classList.remove("dark");
  }, []);

  const toggleDarkMode = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    localStorage.setItem('darkMode', newIsDark.toString());
    if (newIsDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <button
      onClick={toggleDarkMode}
      className="btn btn-outline"
      aria-label="Toggle Dark Mode"
    >
      {isDark ? "Mode Clair" : "Mode Sombre"}
    </button>
  );
}
