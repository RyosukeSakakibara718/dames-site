"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    // One-off sync with the inline theme script in layout.tsx, which may have
    // already flipped data-theme before React hydrates.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (current === "light" || current === "dark") setTheme(current);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("dames-theme", next);
    } catch {
      // localStorage unavailable — theme just won't persist across visits
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label="独房の照明を切り替える"
      className="group relative flex h-8 w-14 shrink-0 items-center rounded-full border border-current/25 px-1 transition-colors"
    >
      <span
        aria-hidden
        className={`absolute inset-y-1 left-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-charcoal shadow-sm transition-transform duration-300 ease-out ${
          isDark ? "translate-x-0" : "translate-x-6"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
          {isDark ? (
            <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 1020.354 15.354z" />
          ) : (
            <path d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.657-6.657l1.414-1.414M4.929 19.071l1.414-1.414M19.071 19.071l-1.414-1.414M4.929 4.929L6.343 6.343M12 7a5 5 0 100 10 5 5 0 000-10z" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          )}
        </svg>
      </span>
    </button>
  );
}
