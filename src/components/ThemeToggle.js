"use client";

import { Moon, Sun } from "lucide-react";

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  const apply = () => {
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  // Cross-fade the whole page where the browser supports it.
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      className="grid size-9 place-items-center rounded-[10px] border border-line bg-surface transition-colors hover:border-accent"
    >
      {/* Icons swap with CSS so server and client markup always match */}
      <Sun size={17} className="hidden light:block" />
      <Moon size={17} className="light:hidden" />
    </button>
  );
}
