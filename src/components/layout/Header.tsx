'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import ThemeToggle from '../theme/ThemeToggle';
import SearchBar from '../search/SearchBar';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isTablet: boolean;
  onSectionChange: (section: string) => void;
}

const Header: React.FC<HeaderProps> = ({
  sidebarOpen,
  setSidebarOpen,
  isTablet,
  onSectionChange,
}) => {
  const { currentTheme } = useTheme();

  return (
    <header
      style={{
        position: 'fixed',
        top: '0',
        left: '0',
        right: '0',
        height: '60px',
        backgroundColor: currentTheme.bgSecondary,
        borderBottom: `1px solid ${currentTheme.border}`,
        zIndex: 1000,
        backdropFilter: 'blur(10px)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%',
          padding: '0 20px',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button
            style={{
              display: isTablet ? 'block' : 'none',
              background: 'none',
              border: 'none',
              color: currentTheme.text,
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '6px',
            }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link
            href="/"
            onClick={() => onSectionChange('home')}
            style={{
              fontSize: '24px',
              fontWeight: '700',
              fontFamily: 'JetBrains Mono, monospace',
              color: currentTheme.accent,
              cursor: 'pointer',
              textDecoration: 'none',
            }}
          >
            pub
          </Link>
        </div>

        <SearchBar onArticleSelect={onSectionChange} />

        <div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
