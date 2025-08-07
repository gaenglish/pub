// app/api/articles/route.ts
import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

interface ArticleInfo {
    filePath: string;
    category: string;
    fileName: string;
    lastModified?: Date;
}

async function scanArticlesDirectory(dir: string, baseDir: string = ''): Promise<ArticleInfo[]> {
    const articles: ArticleInfo[] = [];
    
    try {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            const relativePath = baseDir ? `${baseDir}/${entry.name}` : entry.name;
            
            if (entry.isDirectory()) {
                // Recursively scan subdirectories
                const subArticles = await scanArticlesDirectory(fullPath, relativePath);
                articles.push(...subArticles);
            } else if (entry.isFile() && entry.name.endsWith('.md')) {
                // Get file stats for last modified date
                const stats = await fs.stat(fullPath);
                
                const category = baseDir || 'root';
                articles.push({
                    filePath: relativePath,
                    category,
                    fileName: entry.name,
                    lastModified: stats.mtime
                });
            }
        }
    } catch (error) {
        console.error(`Error scanning directory ${dir}:`, error);
    }
    
    return articles;
}

export async function GET() {
    try {
        const articlesDir = path.join(process.cwd(), 'public', 'content', 'articles');
        
        // Check if articles directory exists
        try {
            await fs.access(articlesDir);
        } catch {
            return NextResponse.json({ articles: [] });
        }
        
        const articles = await scanArticlesDirectory(articlesDir);
        
        // Sort by category and then by name
        articles.sort((a, b) => {
            if (a.category !== b.category) {
                return a.category.localeCompare(b.category);
            }
            return a.fileName.localeCompare(b.fileName);
        });
        
        return NextResponse.json({ 
            articles: articles.map(article => ({
                filePath: article.filePath,
                category: article.category,
                fileName: article.fileName,
                lastModified: article.lastModified?.toISOString()
            }))
        });
    } catch (error) {
        console.error('Error in articles API route:', error);
        return NextResponse.json(
            { error: 'Failed to scan articles directory' },
            { status: 500 }
        );
    }
}