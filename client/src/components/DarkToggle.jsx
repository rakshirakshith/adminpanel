// client/src/components/DarkToggle.jsx
import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function DarkToggle() {
  const [dark, setDark] = useState(() => {
    try {
      const v = localStorage.getItem("darkMode");
      if (v !== null) return v === "true";
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("darkMode", dark ? "true" : "false");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(s => !s)}
      aria-label="Toggle dark mode"
      className="p-2 rounded-md border bg-white/10 hover:bg-white/20 transition"
      title="Toggle dark mode"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
