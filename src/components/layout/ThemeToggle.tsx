import { useEffect, useState } from "react";

type Theme = "dark" | "light";

/** Switches between the light (default) and dark themes and remembers the choice. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("light", next === "light");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the choice just will not be remembered.
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`rounded-full border border-border px-4 py-1.5 font-display text-sm text-ink-muted transition-colors hover:border-cherry hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry ${className}`}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
