'use client';

import React, { useState, useRef, useEffect, memo } from 'react';
import { Search } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import { searchArticles, SearchResult } from '@/lib/searchUtils';
import SearchResults from './SearchResults';

interface SearchBarProps {
  onArticleSelect?: (articleId: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onArticleSelect }) => {
  const { currentTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Handle search functionality
  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length >= 2) {
        setIsSearching(true);
        setShowSearchResults(true);
        try {
          const results = await searchArticles(searchQuery);
          setSearchResults(results);
        } catch (error) {
          console.error('Search failed:', error);
          setSearchResults([]);
        } finally {
          setIsSearching(false);
        }
      } else {
        setShowSearchResults(false);
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Handle click outside to close search results
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSearchResults(false);
      }
    }

    // Add event listener
    document.addEventListener('mousedown', handleClickOutside);

    // Clean up
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleResultClick = (articleId: string) => {
    setSearchQuery('');
    setShowSearchResults(false);
    if (onArticleSelect) {
      onArticleSelect(articleId);
    }
  };

  return (
    <div
      ref={searchContainerRef}
      style={{
        flex: 1,
        maxWidth: '500px',
        margin: '0 40px',
        position: 'relative',
      }}
    >
      <Search
        style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: currentTheme.textMuted,
          width: '18px',
          height: '18px',
        }}
      />
      <input
        type="text"
        placeholder="Search documentation..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 12px 10px 40px',
          backgroundColor: currentTheme.bg,
          border: `1px solid ${currentTheme.border}`,
          borderRadius: showSearchResults ? '8px 8px 0 0' : '8px',
          color: currentTheme.text,
          fontSize: '14px',
        }}
      />

      {showSearchResults && (
        <SearchResults
          results={searchResults}
          isSearching={isSearching}
          onResultClick={handleResultClick}
        />
      )}
    </div>
  );
};

export default memo(SearchBar);
