"use client";

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
}

export default function ThemeButton() {
  return (
    <button type="button" aria-label="Switch between light and dark" onClick={toggleTheme}>
      [ ◐ ]
    </button>
  );
}
