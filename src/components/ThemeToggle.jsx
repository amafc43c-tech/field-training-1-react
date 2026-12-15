import React from 'react';

export function ThemeToggle({ isDarkMode, setIsDarkMode }) {
  return (
    <button
      type="button"
      className={`btn ${isDarkMode ? 'btn-warning' : 'btn-dark'} btn-sm fw-bold`}
      onClick={() => setIsDarkMode(prev => !prev)}
    >
      {isDarkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}

export default ThemeToggle;
