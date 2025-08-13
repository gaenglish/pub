'use client';

import React, {useState, useEffect, useCallback} from 'react';
import { useTheme } from '../theme/ThemeContext';
import Header from './Header';
import Sidebar from './Sidebar';
import { NavigationItem } from '@/lib/navigation';

interface LayoutProps {
  children: React.ReactNode;
  navigation: NavigationItem[];
  activeSection: string;
  navigationLoading: boolean;
  onSectionChange: (section: string) => void;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  navigation,
  activeSection,
  navigationLoading,
  onSectionChange,
}) => {
  const { currentTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Handle responsive behavior after hydration
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth <= 1024);
    };

    // Set initial values
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Clean up
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSidebarClose = useCallback(() => setSidebarOpen(false), []);

  return (
    <div
      style={{
        minHeight: '100vh',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
        backgroundColor: currentTheme.bg,
        color: currentTheme.text,
      }}
    >
      <Header
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        isTablet={isTablet}
        onSectionChange={onSectionChange}
      />

      <div style={{ display: 'flex', marginTop: '60px', minHeight: 'calc(100vh - 60px)' }}>
        <Sidebar
          navigation={navigation}
          activeSection={activeSection}
          sidebarOpen={sidebarOpen}
          isTablet={isTablet}
          navigationLoading={navigationLoading}
          onSectionChange={onSectionChange}
          onSidebarClose={handleSidebarClose}
        />

        <main
          style={{
            flex: 1,
            marginLeft: isTablet ? '0' : '280px',
            minHeight: 'calc(100vh - 60px)',
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
