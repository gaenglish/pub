'use client';

import React, { memo } from 'react';
import { FileText } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import { SearchResult } from '@/lib/searchUtils';

interface SearchResultsProps {
  results: SearchResult[];
  isSearching: boolean;
  onResultClick: (articleId: string) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ results, isSearching, onResultClick }) => {
  const { currentTheme } = useTheme();

  return (
    <div
      style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        backgroundColor: currentTheme.bg,
        border: `1px solid ${currentTheme.border}`,
        borderTop: 'none',
        borderRadius: '0 0 8px 8px',
        maxHeight: '400px',
        overflowY: 'auto',
        zIndex: 1001,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      }}
    >
      {isSearching ? (
        <div style={{ padding: '15px', textAlign: 'center', color: currentTheme.textSecondary }}>
          Searching...
        </div>
      ) : results.length === 0 ? (
        <div style={{ padding: '15px', textAlign: 'center', color: currentTheme.textSecondary }}>
          No results found
        </div>
      ) : (
        <div>
          {results.map((result, index) => (
            <div
              key={result.id}
              onClick={() => onResultClick(result.id)}
              style={{
                padding: '12px 15px',
                borderBottom:
                  index < results.length - 1 ? `1px solid ${currentTheme.border}` : 'none',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
                backgroundColor: currentTheme.bg,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = currentTheme.bgSecondary;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = currentTheme.bg;
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}
              >
                <FileText size={16} style={{ color: currentTheme.accent }} />
                <div
                  style={{
                    fontWeight: '600',
                    color: currentTheme.text,
                    fontSize: '14px',
                  }}
                >
                  {result.title}
                </div>
              </div>

              {result.description && (
                <div
                  style={{
                    fontSize: '12px',
                    color: currentTheme.textSecondary,
                    marginBottom: '6px',
                    marginLeft: '24px',
                  }}
                >
                  {result.description}
                </div>
              )}

              <div
                style={{
                  fontSize: '12px',
                  color: currentTheme.textMuted,
                  marginLeft: '24px',
                }}
              >
                {result.excerpt.replace(/\.\.\./g, '…')}
              </div>

              <div
                style={{
                  display: 'inline-block',
                  fontSize: '11px',
                  padding: '2px 6px',
                  backgroundColor: `${currentTheme.accent}20`,
                  color: currentTheme.accent,
                  borderRadius: '4px',
                  marginTop: '8px',
                  marginLeft: '24px',
                }}
              >
                {result.category}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default memo(SearchResults);
