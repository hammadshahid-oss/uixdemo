"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "./Icons";

export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("lf-theme", next ? "dark" : "light");
    } catch (e) {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className={`focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors duration-200 hover:text-fg ${className}`}
    >
      {/* Render a stable icon until mounted to avoid hydration mismatch */}
      {mounted && dark ? (
        <Sun width={20} height={20} />
      ) : (
        <Moon width={20} height={20} />
      )}
    </button>
  );
}
