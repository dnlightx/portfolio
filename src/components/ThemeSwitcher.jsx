import { useState } from 'react';

export default function ThemeSwitcher() {
  const [isLight, setIsLight] = useState(() => document.documentElement.dataset.theme === 'light');
  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';

  function toggleTheme() {
    const nextTheme = isLight ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    setIsLight(!isLight);

    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  }

  return (
    <button type="button" className="theme-switch" aria-label={label} title={label} onClick={toggleTheme}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isLight ? (
          <path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M6.3 17.7l-1.4 1.4m12.8-12.8 1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  );
}
