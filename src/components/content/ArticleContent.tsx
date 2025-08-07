'use client';

import React from 'react';
import { useTheme } from '../theme/ThemeContext';
import ArticleRenderer from '../ArticleRenderer';
import LoadingState from './LoadingState';
import { CategoryLandingPage } from '@/lib/categoryLandingPages';

interface Article {
  metadata: {
    title: string;
    description?: string;
  };
  content: string;
}

interface ArticleContentProps {
  activeSection: string;
  currentArticle: Article | null;
  loading: boolean;
  showCategoryLanding: boolean;
  onArticleSelect: (articleId: string) => void;
}

const ArticleContent: React.FC<ArticleContentProps> = ({
  activeSection,
  currentArticle,
  loading,
  showCategoryLanding,
  onArticleSelect,
}) => {
  const { currentTheme } = useTheme();
  if (activeSection === 'home') {
    return null;
  }

  // Show category landing page if applicable
  if (showCategoryLanding) {
    return (
      <CategoryLandingPage
        categoryId={activeSection}
        currentTheme={currentTheme}
        onArticleSelect={onArticleSelect}
        isMobile={false} // This should be passed from parent
      />
    );
  }

  if (loading) {
    return <LoadingState currentTheme={currentTheme} />;
  }

  if (currentArticle) {
    return (
      <ArticleRenderer
        article={currentArticle}
        currentTheme={currentTheme}
        activeSection={activeSection}
      />
    );
  }

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', padding: '100px 40px' }}>
        <h2
          style={{
            fontSize: '28px',
            fontWeight: '600',
            marginBottom: '15px',
            color: currentTheme.text,
          }}
        >
          Coming Soon
        </h2>
        <p style={{ color: currentTheme.textSecondary }}>
          This section is under construction. Check back soon!
        </p>
      </div>
    </div>
  );
};

export default ArticleContent;
