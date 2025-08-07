'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const { darkMode, toggleTheme, currentTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={className}
      style={{
        background: 'none',
        border: 'none',
        color: currentTheme.text,
        cursor: 'pointer',
        padding: '8px',
        borderRadius: '6px',
      }}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

export default ThemeToggle;
