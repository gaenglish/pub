// lib/searchUtils.ts
import matter from 'gray-matter';
import { generateNavigation } from './navigation';

// Get all article files from the articles directory
async function getArticleFiles(): Promise<string[]> {
  try {
    // Check if we're on the server side
    if (typeof window === 'undefined') {
      // On server side, use known files for now
      return [
        'ai-fundamentals/llm-integration.md',
        'ai-fundamentals/prompt-engineering.md',
        'ai-fundamentals/vector-databases.md',
        'ai-fundamentals/ai-debugging.md',
        'platforms/cross-platform.md',
        'platforms/native-development.md',
        'platforms/cloud-deployment.md',
        'community/overview.md'
      ];
    }
    
    const response = await fetch('/api/articles');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.articles.map((article: { filePath: string }) => article.filePath);
  } catch (error) {
    console.error('Failed to get article files:', error);
    
    // Fallback to known files if API fails
    return [
      'ai-fundamentals/llm-integration.md',
      'ai-fundamentals/prompt-engineering.md',
      'ai-fundamentals/vector-databases.md',
      'ai-fundamentals/ai-debugging.md',
      'platforms/cross-platform.md',
      'platforms/native-development.md',
      'platforms/cloud-deployment.md',
      'community/overview.md'
    ];
  }
}

export interface SearchResult {
  id: string;
  title: string;
  description?: string;
  category?: string;
  filePath: string;
  excerpt: string;
  relevance: number;
}

/**
 * Search through all articles based on a query string
 * @param query The search query
 * @returns Array of search results sorted by relevance
 */
export async function searchArticles(query: string): Promise<SearchResult[]> {
  if (!query || query.trim() === '') {
    return [];
  }

  const normalizedQuery = query.toLowerCase().trim();
  const searchTerms = normalizedQuery.split(/\s+/).filter(term => term.length > 1);
  
  if (searchTerms.length === 0) {
    return [];
  }

  try {
    // Get all article files
    const articleFiles = await getArticleFiles();
    const results: SearchResult[] = [];

    // Process each article file
    for (const filePath of articleFiles) {
      try {
        const response = await fetch(`/content/articles/${filePath}`);
        if (!response.ok) continue;

        const content = await response.text();
        
        // Skip empty files
        if (!content.trim()) {
          continue;
        }

        const { data: frontmatter, content: articleContent } = matter(content);
        
        // Skip files without proper metadata
        if (!frontmatter.title) {
          continue;
        }

        // Calculate relevance score
        let relevance = 0;
        let matchedExcerpt = '';

        // Search in title (highest weight)
        const title = frontmatter.title.toLowerCase();
        for (const term of searchTerms) {
          if (title.includes(term)) {
            relevance += 10;
          }
        }

        // Search in description (high weight)
        if (frontmatter.description) {
          const description = frontmatter.description.toLowerCase();
          for (const term of searchTerms) {
            if (description.includes(term)) {
              relevance += 5;
            }
          }
        }

        // Search in tags (high weight)
        if (frontmatter.tags && Array.isArray(frontmatter.tags)) {
          const tags = frontmatter.tags.map(tag => tag.toLowerCase());
          for (const term of searchTerms) {
            if (tags.some(tag => tag.includes(term))) {
              relevance += 5;
            }
          }
        }

        // Search in content (lower weight)
        const normalizedContent = articleContent.toLowerCase();
        for (const term of searchTerms) {
          const termIndex = normalizedContent.indexOf(term);
          if (termIndex !== -1) {
            relevance += 1;
            
            // Extract excerpt around the first match if we don't have one yet
            if (!matchedExcerpt) {
              const start = Math.max(0, termIndex - 50);
              const end = Math.min(normalizedContent.length, termIndex + term.length + 100);
              matchedExcerpt = normalizedContent.substring(start, end);
              
              // Add ellipsis if needed
              if (start > 0) {
                matchedExcerpt = '...' + matchedExcerpt;
              }
              if (end < normalizedContent.length) {
                matchedExcerpt = matchedExcerpt + '...';
              }
            }
          }
        }

        // Only include results with some relevance
        if (relevance > 0) {
          // Create article ID from file path
          const id = filePath
            .replace(/\.md$/, '')
            .replace(/\//g, '-')
            .toLowerCase();

          // Determine category from file path
          const pathParts = filePath.split('/');
          const category = pathParts.length > 1 ? pathParts[0] : 'other';

          // If we didn't find a specific excerpt, use the beginning of the content
          if (!matchedExcerpt) {
            matchedExcerpt = normalizedContent.substring(0, 150) + '...';
          }

          results.push({
            id,
            title: frontmatter.title,
            description: frontmatter.description,
            category,
            filePath,
            excerpt: matchedExcerpt,
            relevance
          });
        }
      } catch (error) {
        console.warn(`Failed to process article ${filePath} during search:`, error);
      }
    }

    // Sort results by relevance (highest first)
    return results.sort((a, b) => b.relevance - a.relevance);
  } catch (error) {
    console.error('Search failed:', error);
    return [];
  }
}