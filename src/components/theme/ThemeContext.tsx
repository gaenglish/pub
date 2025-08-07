'use client';

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

// Define theme objects
export const themes = {
  dark: {
    bg: '#0a0a0a',
    bgSecondary: '#151515',
    bgTertiary: '#1f1f1f',
    text: '#ffffff',
    textSecondary: '#d0d0d0',
    textMuted: '#888888',
    border: '#2a2a2a',
    accent: '#00d4ff',
    accentSecondary: '#39ff14',
    codeBg: '#1a1a1a',
  },
  light: {
    bg: '#ffffff',
    bgSecondary: '#f8f9fa',
    bgTertiary: '#e9ecef',
    text: '#0f172a',
    textSecondary: '#334155',
    textMuted: '#64748b',
    border: '#dee2e6',
    accent: '#00d4ff',
    accentSecondary: '#28a745',
    codeBg: '#f8f9fa',
  },
};

export type ThemeType = typeof themes.dark;

interface ThemeContextType {
  darkMode: boolean;
  toggleTheme: () => void;
  currentTheme: ThemeType;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    // Check if localStorage is available (client-side)
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('darkMode');
      // Return saved preference or default to true if not found
      return savedMode !== null ? savedMode === 'true' : true;
    }
    return true; // Default to dark mode on server-side rendering
  });

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    // Save preference to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('darkMode', String(newMode));
    }
  };

  const currentTheme = darkMode ? themes.dark : themes.light;

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, currentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
