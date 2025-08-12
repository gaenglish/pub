'use client';

import React, { useEffect, useState } from 'react';
import { loadArticle } from '@/lib/articleLoader';

interface Article {
  metadata: {
    title: string;
    description?: string;
    author?: string;
    date?: string;
    category?: string;
    tags?: string[];
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    estimatedTime?: string;
    prerequisites?: string[];
  };
  content: string;
}

export default function TestPlatforms() {
  const [article, setArticle] = useState<Article | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function testLoadPlatforms() {
      try {
        setLoading(true);
        const result = await loadArticle('platforms');
        setArticle(result);
        setError(null);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setArticle(null);
      } finally {
        setLoading(false);
      }
    }

    testLoadPlatforms();
  }, []);

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Testing Platforms Article Loading</h1>

      {loading && <p>Loading...</p>}

      {error && (
        <div
          style={{
            padding: '20px',
            backgroundColor: '#ffebee',
            borderRadius: '8px',
            marginTop: '20px',
          }}
        >
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      )}

      {article && (
        <div
          style={{
            padding: '20px',
            backgroundColor: '#e3f2fd',
            borderRadius: '8px',
            marginTop: '20px',
          }}
        >
          <h2>Success!</h2>
          <h3>Article: {article.metadata.title}</h3>
          <p>Description: {article.metadata.description || 'No description'}</p>
          <div style={{ marginTop: '20px' }}>
            <h4>Content Preview:</h4>
            <pre
              style={{
                backgroundColor: '#f5f5f5',
                padding: '10px',
                borderRadius: '4px',
                maxHeight: '200px',
                overflow: 'auto',
              }}
            >
              {article.content.substring(0, 500)}
              {article.content.length > 500 ? '...' : ''}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
