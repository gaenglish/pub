// lib/navigation.ts
import React from 'react';
import matter from 'gray-matter';
import { categoryConfigs, defaultCategory, homeNavItem } from './navigationConfig';

// Define navigation item types
export interface NavigationItem {
    id: string;
    label: string;
    icon?: React.ComponentType<{ size?: number }>;
    file?: string;
    children?: NavigationChild[];
    description?: string;
}

export interface NavigationChild {
    id: string;
    label: string;
    file: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    estimatedTime?: string;
    description?: string;
}

interface ArticleMetadata {
    title: string;
    description?: string;
    category?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    estimatedTime?: string;
    date?: string;
    order?: number;
}

// Cache for navigation to avoid re-generating on every call
let navigationCache: NavigationItem[] | null = null;
let lastCacheTime = 0;
const CACHE_TTL = 30000; // 30 seconds cache

// Generate navigation from filesystem
export async function generateNavigation(): Promise<NavigationItem[]> {
    // Return cached navigation if still valid
    const now = Date.now();
    if (navigationCache && (now - lastCacheTime) < CACHE_TTL) {
        return navigationCache;
    }

    try {
        const navigation: NavigationItem[] = [homeNavItem];
        const categories = new Map<string, NavigationChild[]>();

        // Get all article files
        const articleFiles = await getArticleFiles();

        // Process each article file
        for (const filePath of articleFiles) {
            try {
                const response = await fetch(`/content/articles/${filePath}`);
                if (!response.ok) continue;

                const content = await response.text();
                
                // Skip empty files
                if (!content.trim()) {
                    console.warn(`Skipping empty file: ${filePath}`);
                    continue;
                }

                const { data: frontmatter } = matter(content);
                const metadata = frontmatter as ArticleMetadata;
                
                // Skip files without proper metadata
                if (!metadata.title) {
                    console.warn(`Skipping file without title: ${filePath}`);
                    continue;
                }

                // Determine category from file path or frontmatter
                const pathParts = filePath.split('/');
                const categoryFromPath = pathParts.length > 1 ? pathParts[0] : 'other';
                
                // Normalize category name from metadata or use path
                let category;
                if (metadata.category) {
                    // Convert to lowercase and replace spaces with hyphens
                    const normalizedCategory = metadata.category.toLowerCase().replace(/\s+/g, '-');
                    
                    // Special case for "platform-development" to map to "platforms"
                    if (normalizedCategory === 'platform-development') {
                        category = 'platforms';
                    } else {
                        category = normalizedCategory;
                    }
                } else {
                    category = categoryFromPath;
                }

                // Create navigation child item
                const articleId = createArticleId(filePath);
                const childItem: NavigationChild = {
                    id: articleId,
                    label: metadata.title || formatFileName(filePath),
                    file: filePath,
                    difficulty: metadata.difficulty,
                    estimatedTime: metadata.estimatedTime,
                    description: metadata.description
                };

                // Add to appropriate category
                if (!categories.has(category)) {
                    categories.set(category, []);
                }
                categories.get(category)!.push(childItem);
            } catch (error) {
                console.warn(`Failed to process article ${filePath}:`, error);
            }
        }

        // Convert categories to navigation items  
        const processedIds = new Set<string>();
        for (const [categoryKey, children] of categories) {
            const config = categoryConfigs[categoryKey] || {
                ...defaultCategory,
                id: categoryKey, // Use the actual category key as the ID to avoid duplicates
                label: formatCategoryName(categoryKey)
            };
            
            // Skip if we've already processed this ID (shouldn't happen but safety check)
            if (processedIds.has(config.id)) {
                console.warn(`Duplicate category ID detected: ${config.id}`);
                continue;
            }
            processedIds.add(config.id);
            
            // Sort children by date (newest first) then by title
            children.sort((a, b) => {
                // Priority order: beginner -> intermediate -> advanced
                const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };
                const aDiff = a.difficulty ? difficultyOrder[a.difficulty] : 2;
                const bDiff = b.difficulty ? difficultyOrder[b.difficulty] : 2;
                
                if (aDiff !== bDiff) {
                    return aDiff - bDiff;
                }
                
                return a.label.localeCompare(b.label);
            });

            const navItem: NavigationItem = {
                id: config.id,
                label: config.label,
                icon: config.icon,
                description: config.description,
                children: children
            };

            navigation.push(navItem);
        }

        // Sort navigation by order
        navigation.sort((a, b) => {
            if (a.id === 'home') return -1;
            if (b.id === 'home') return 1;
            
            const aConfig = categoryConfigs[a.id] || defaultCategory;
            const bConfig = categoryConfigs[b.id] || defaultCategory;
            return aConfig.order - bConfig.order;
        });

        // Cache the result
        navigationCache = navigation;
        lastCacheTime = now;

        return navigation;
    } catch (error) {
        console.error('Failed to generate navigation:', error);
        // Return fallback static navigation
        return [homeNavItem];
    }
}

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

// Create article ID from file path
function createArticleId(filePath: string): string {
    return filePath
        .replace(/\.md$/, '')
        .replace(/\//g, '-')
        .toLowerCase();
}

// Format file name as title
function formatFileName(filePath: string): string {
    const fileName = filePath.split('/').pop()?.replace(/\.md$/, '') || '';
    return fileName
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Format category name as title
function formatCategoryName(categoryKey: string): string {
    return categoryKey
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Legacy export for backward compatibility
// This will be dynamically populated
export let navigation: NavigationItem[] = [];