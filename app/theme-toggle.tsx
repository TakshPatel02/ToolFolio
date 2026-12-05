"use client";

import { useSyncExternalStore } from "react";

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeToThemeChanges,
    getCurrentTheme,
    getServerTheme,
  );

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("toolfolio-theme", nextTheme);
    window.dispatchEvent(new Event("toolfolio-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      className="inline-flex size-9 shrink-0 items-center justify-center border border-border text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function subscribeToThemeChanges(onChange: () => void) {
  window.addEventListener("toolfolio-theme-change", onChange);
  return () => window.removeEventListener("toolfolio-theme-change", onChange);
}

function getCurrentTheme() {
  return document.documentElement.dataset.theme === "dark";
}

function getServerTheme() {
  return false;
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M16.4 12.6A7 7 0 0 1 7.4 3.6a7 7 0 1 0 9 9Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="10" cy="10" r="3.25" />
      <path
        d="M10 1.75v2m0 12.5v2m8.25-8.25h-2m-12.5 0h-2m14.08-5.83-1.42 1.42M5.59 14.41l-1.42 1.42m11.66 0-1.42-1.42M5.59 5.59 4.17 4.17"
        strokeLinecap="round"
      />
    </svg>
  );
}
