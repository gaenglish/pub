'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import { NavigationItem } from '@/lib/navigation';
import { useTheme } from '../theme/ThemeContext';

interface SidebarProps {
  navigation: NavigationItem[];
  activeSection: string;
  sidebarOpen: boolean;
  isTablet: boolean;
  navigationLoading: boolean;
  onSectionChange: (section: string) => void;
  onSidebarClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  navigation,
  activeSection,
  sidebarOpen,
  isTablet,
  navigationLoading,
  onSectionChange,
  onSidebarClose,
}) => {
  const { currentTheme } = useTheme();

  const handleNavClick = (sectionId: string) => {
    onSectionChange(sectionId);
    if (isTablet) {
      onSidebarClose();
    }
  };

  return (
    <aside
      style={{
        width: '280px',
        backgroundColor: currentTheme.bgSecondary,
        borderRight: `1px solid ${currentTheme.border}`,
        padding: '30px 0',
        position: isTablet ? 'absolute' : 'fixed',
        left: isTablet && !sidebarOpen ? '-280px' : '0',
        top: '60px',
        bottom: '0',
        overflowY: 'auto',
        transition: 'left 0.3s ease',
        zIndex: 999,
      }}
    >
      <nav style={{ padding: '0 20px' }}>
        {navigationLoading ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '40px 20px',
              color: currentTheme.textSecondary,
            }}
          >
            Loading navigation...
          </div>
        ) : navigation.length > 0 ? (
          navigation.map((item: NavigationItem) => (
            <div key={item.id} style={{ marginBottom: '8px' }}>
              {item.id === 'home' ? (
                <Link
                  href="/"
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    padding: '12px 16px',
                    background: activeSection === item.id ? `${currentTheme.accent}20` : 'none',
                    border: 'none',
                    color:
                      activeSection === item.id ? currentTheme.accent : currentTheme.textSecondary,
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    textDecoration: 'none',
                  }}
                >
                  {item.icon && <item.icon size={16} />}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <Link
                  href={`/articles/${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    padding: '12px 16px',
                    background: activeSection === item.id ? `${currentTheme.accent}20` : 'none',
                    border: 'none',
                    color:
                      activeSection === item.id ? currentTheme.accent : currentTheme.textSecondary,
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    textDecoration: 'none',
                  }}
                >
                  {item.icon && <item.icon size={16} />}
                  <span>{item.label}</span>
                </Link>
              )}
              {item.children && (
                <div style={{ marginLeft: '28px', marginTop: '4px' }}>
                  {item.children.map(child => (
                    <Link
                      key={child.id}
                      href={`/articles/${child.id}`}
                      onClick={() => handleNavClick(child.id)}
                      style={{
                        display: 'block',
                        width: '100%',
                        padding: '8px 16px',
                        background:
                          activeSection === child.id ? `${currentTheme.accent}20` : 'none',
                        border: 'none',
                        color:
                          activeSection === child.id ? currentTheme.accent : currentTheme.textMuted,
                        textAlign: 'left',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        fontSize: '13px',
                        marginBottom: '2px',
                        textDecoration: 'none',
                      }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '40px 20px',
              color: currentTheme.textSecondary,
            }}
          >
            No navigation items
          </div>
        )}
      </nav>
    </aside>
  );
};

export default memo(Sidebar);
