import { useEffect, useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";

// Keep STORAGE_KEY and THEME_COLORS in sync with the inline script in index.html,
// which applies the theme before first paint to avoid a flash of the wrong palette.
const STORAGE_KEY = "theme";
const THEME_COLORS = { dark: "#0a0a0a", light: "#fafafa" };
const LIGHT_QUERY = "(prefers-color-scheme: light)";

function isTheme(value) {
  return value === "light" || value === "dark";
}

function readStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

function getInitialTheme() {
  const applied = document.documentElement.dataset.theme;
  if (isTheme(applied)) return applied;
  return (
    readStoredTheme() ??
    (window.matchMedia(LIGHT_QUERY).matches ? "light" : "dark")
  );
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLORS[theme]);
  }, [theme]);

  // Follow OS-level changes until the visitor picks a theme explicitly.
  useEffect(() => {
    const media = window.matchMedia(LIGHT_QUERY);
    const handleChange = (event) => {
      if (!readStoredTheme()) setTheme(event.matches ? "light" : "dark");
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this visit.
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);
      return;
    }

    // Cross-fade the whole page between palettes where supported.
    document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
  };

  return { theme, toggleTheme };
}
