// lib/articleLoader.ts
import React from 'react';
import matter from 'gray-matter';
import { generateNavigation } from './navigation';

// Define navigation item types
interface NavigationItem {
    id: string;
    label: string;
    icon?: React.ComponentType<{ size?: number }>;
    file?: string;
    children?: NavigationChild[];
}

interface NavigationChild {
    id: string;
    label: string;
    file: string;
}

// Cache loaded articles
const articleCache = new Map<string, Article>();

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

// Helper function to find article path in navigation structure
const findArticlePath = (sectionId: string, navItems: NavigationItem[]): string | null => {
    // Handle empty or invalid inputs
    if (!sectionId || !navItems || !Array.isArray(navItems) || navItems.length === 0) {
        return null;
    }

    for (const item of navItems) {
        // Direct match with file
        if (item.id === sectionId && item.file) {
            return item.file;
        }
        
        // Check children if present
        if (item.children && item.children.length > 0) {
            // First check if any child matches the sectionId
            for (const child of item.children) {
                if (child.id === sectionId && child.file) {
                    return child.file;
                }
            }
            
            // If this is a parent section with children but no direct file,
            // and the sectionId matches the parent id, return the first child's file
            if (item.id === sectionId && !item.file && item.children.length > 0 && item.children[0].file) {
                return item.children[0].file;
            }
        }
    }
    
    return null;
};

export const loadArticle = async (sectionId: string): Promise<Article> => {
    // Check cache first
    if (articleCache.has(sectionId)) {
        return articleCache.get(sectionId);
    }

    // Get dynamic navigation and find article file path
    const navigation = await generateNavigation();
    const articlePath = findArticlePath(sectionId, navigation);
    if (!articlePath) {
        throw new Error(`Article not found: ${sectionId}`);
    }

    try {
        // In Next.js, we'll dynamically import the markdown files
        const response = await fetch(`/content/articles/${articlePath}`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const markdownContent = await response.text();

        // Parse frontmatter and content using gray-matter
        const { data: metadata, content } = matter(markdownContent);

        const article: Article = {
            metadata: metadata as ArticleMetadata,
            content
        };

        // Cache the result
        articleCache.set(sectionId, article);

        return article;
    } catch (error) {
        console.error(`Failed to load article ${sectionId}:`, error);
        throw error;
    }
};