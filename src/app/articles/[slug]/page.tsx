'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { loadArticle } from '@/lib/articleLoader';
import ArticleRenderer from '@/components/ArticleRenderer';
import PubWebsite from '@/components/PubWebsite';

interface ArticleMetadata {
  title: string;
  description?: string;
  author?: string;
  date?: string;
  category?: string;
  tags?: string[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime?: string;
  prerequisites?: string[];
}

interface Article {
  metadata: ArticleMetadata;
  content: string;
}

// Define the theme types
const theme = {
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

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Check if localStorage is available (client-side)
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('darkMode');
      // Return saved preference or default to true if not found
      setDarkMode(savedMode !== null ? savedMode === 'true' : true);
    }
  }, []);

  useEffect(() => {
    const loadArticleContent = async () => {
      setLoading(true);
      try {
        // Use the slug directly with the updated articleLoader
        const articleData = await loadArticle(slug);
        setArticle(articleData);
      } catch (error) {
        console.error('Failed to load article:', error);
        setArticle({
          metadata: { title: 'Article Not Found', description: 'This article is coming soon!' },
          content: '# Coming Soon\n\nThis section is under construction. Check back soon!',
        });
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadArticleContent();
    }
  }, [slug]);

  const currentTheme = darkMode ? theme.dark : theme.light;

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: currentTheme.bg,
          color: currentTheme.textSecondary,
        }}
      >
        Loading article...
      </div>
    );
  }

  if (!article) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: currentTheme.bg,
          color: currentTheme.textSecondary,
        }}
      >
        Article not found
      </div>
    );
  }

  return <PubWebsite initialSection={slug} initialArticle={article} />;
}
