// components/PubWebsite.tsx
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Book } from 'lucide-react';
import { loadArticle } from '@/lib/articleLoader';
import { generateNavigation, NavigationItem, getCurrentNavigation } from '@/lib/navigation';
import { categoryLandingPages } from '@/lib/categoryLandingPages';
import { ThemeProvider } from './theme/ThemeContext';
import Layout from './layout/Layout';
import HomePage from './content/HomePage';
import ArticleContent from './content/ArticleContent';

interface PubWebsiteProps {
  initialSection?: string;
  initialArticle?: {
    metadata: { title: string; description?: string };
    content: string;
  } | null;
}

export default function PubWebsite({ initialSection, initialArticle }: PubWebsiteProps = {}) {
  // State management
  const [activeSection, setActiveSection] = useState(initialSection || 'home');
  const [navigation, setNavigation] = useState<NavigationItem[]>(() => {
    // Initialize with current navigation if available to prevent flashing
    return getCurrentNavigation() || [];
  });
  const [navigationLoading, setNavigationLoading] = useState(true);
  const [currentArticle, setCurrentArticle] = useState<{
    metadata: { title: string; description?: string };
    content: string;
  } | null>(initialArticle || null);
  const [loading, setLoading] = useState(false);
  const [showCategoryLanding, setShowCategoryLanding] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [, setIsTablet] = useState(false);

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

  // Load article when section changes
  useEffect(() => {
    if (activeSection !== 'home') {
      // Check if this is a category landing page
      const isCategoryLanding = categoryLandingPages.hasOwnProperty(activeSection);

      if (isCategoryLanding) {
        setShowCategoryLanding(true);
        setCurrentArticle(null);
      } else {
        setShowCategoryLanding(false);
        // If we're on initial render and have initialArticle, don't reload
        if (initialArticle && activeSection === initialSection) {
          // Article is already set in state from initialArticle
        } else {
          loadArticleContent(activeSection);
        }
      }
    } else {
      setShowCategoryLanding(false);
      setCurrentArticle(null);
    }
  }, [activeSection, initialArticle, initialSection]);

  // Load dynamic navigation
  useEffect(() => {
    const loadNavigation = async () => {
      try {
        const nav = await generateNavigation();
        setNavigation(nav);
      } catch (error) {
        console.error('Failed to load navigation:', error);
        // Fallback to minimal navigation
        setNavigation([{ id: 'home', label: 'Home', icon: Book }]);
      } finally {
        setNavigationLoading(false);
      }
    };

    loadNavigation();
  }, []);

  const loadArticleContent = async (sectionId: string) => {
    setLoading(true);
    try {
      const article = await loadArticle(sectionId);
      setCurrentArticle(article);
    } catch (error) {
      console.error('Failed to load article:', error);
      setCurrentArticle({
        metadata: { title: 'Article Not Found', description: 'This article is coming soon!' },
        content: '# Coming Soon\n\nThis section is under construction. Check back soon!',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSectionChange = React.useCallback((sectionId: string) => {
    setActiveSection(sectionId);
  }, []);

  // Memoize navigation to prevent unnecessary re-renders
  const memoizedNavigation = useMemo(() => navigation, [navigation]);

  // Stable loading state that doesn't cause flashing
  const stableNavigationLoading = useMemo(() => {
    return navigationLoading && navigation.length === 0;
  }, [navigationLoading, navigation.length]);

  return (
    <ThemeProvider>
      <Layout
        navigation={memoizedNavigation}
        activeSection={activeSection}
        navigationLoading={stableNavigationLoading}
        onSectionChange={handleSectionChange}
      >
        {activeSection === 'home' ? (
          <HomePage isMobile={isMobile} onSectionChange={handleSectionChange} />
        ) : (
          <ArticleContent
            activeSection={activeSection}
            currentArticle={currentArticle}
            loading={loading}
            showCategoryLanding={showCategoryLanding}
            onArticleSelect={handleSectionChange}
          />
        )}
      </Layout>
    </ThemeProvider>
  );
}
