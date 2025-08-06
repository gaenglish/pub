// components/ArticleRenderer.tsx
'use client';

import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import CodeBlock from './CodeBlock';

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

interface ArticleRendererProps {
    article: Article;
    currentTheme: any;
    activeSection: string;
}

const ArticleRenderer: React.FC<ArticleRendererProps> = ({
                                                             article,
                                                             currentTheme,
                                                             activeSection
                                                         }) => {
    if (!article) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '400px',
                color: currentTheme.textSecondary
            }}>
                Loading article...
            </div>
        );
    }

    const { metadata, content } = article;

    const getDifficultyColor = (difficulty?: string) => {
        switch (difficulty) {
            case 'beginner': return '#28a745';
            case 'intermediate': return '#ffc107';
            case 'advanced': return '#dc3545';
            default: return currentTheme.textMuted;
        }
    };

    return (
        <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
            {/* Breadcrumb */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                color: currentTheme.textMuted,
                marginBottom: '15px'
            }}>
                <span>pub</span>
                <ChevronRight size={16} />
                <span style={{ textTransform: 'capitalize' }}>
          {metadata.category || 'Documentation'}
        </span>
            </div>

            {/* Article Header */}
            <header style={{ marginBottom: '40px' }}>
                <h1 style={{
                    fontSize: '36px',
                    fontWeight: '700',
                    marginBottom: '15px',
                    color: currentTheme.text,
                    lineHeight: '1.2'
                }}>
                    {metadata.title}
                </h1>

                {metadata.description && (
                    <p style={{
                        fontSize: '18px',
                        lineHeight: '1.6',
                        color: currentTheme.textSecondary,
                        marginBottom: '20px'
                    }}>
                        {metadata.description}
                    </p>
                )}

                {/* Article Meta Information */}
                <div style={{
                    display: 'flex',
                    gap: '20px',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    fontSize: '14px',
                    color: currentTheme.textMuted,
                    marginBottom: '20px'
                }}>
                    {metadata.author && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              👤 {metadata.author}
            </span>
                    )}
                    {metadata.date && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              📅 {new Date(metadata.date).toLocaleDateString()}
            </span>
                    )}
                    {metadata.estimatedTime && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              ⏱️ {metadata.estimatedTime}
            </span>
                    )}
                    {metadata.difficulty && (
                        <span style={{
                            padding: '4px 12px',
                            backgroundColor: `${getDifficultyColor(metadata.difficulty)}20`,
                            color: getDifficultyColor(metadata.difficulty),
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '600',
                            textTransform: 'capitalize'
                        }}>
              {metadata.difficulty}
            </span>
                    )}
                </div>

                {/* Prerequisites */}
                {metadata.prerequisites && metadata.prerequisites.length > 0 && (
                    <div style={{
                        padding: '16px',
                        backgroundColor: currentTheme.bgTertiary,
                        borderRadius: '8px',
                        marginBottom: '20px'
                    }}>
                        <h4 style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: currentTheme.text,
                            marginBottom: '8px'
                        }}>
                            Prerequisites:
                        </h4>
                        <ul style={{
                            margin: '0',
                            paddingLeft: '20px',
                            color: currentTheme.textSecondary
                        }}>
                            {metadata.prerequisites.map((prereq, index) => (
                                <li key={index} style={{ marginBottom: '4px' }}>{prereq}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </header>

            {/* Article Content */}
            <article style={{
                lineHeight: '1.7',
                color: currentTheme.textSecondary
            }}>
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        // Custom heading renderer
                        h1: ({ children, ...props }) => (
                            <h1 style={{
                                fontSize: '32px',
                                fontWeight: '700',
                                marginTop: '40px',
                                marginBottom: '20px',
                                color: currentTheme.text,
                                lineHeight: '1.2'
                            }} {...props}>
                                {children}
                            </h1>
                        ),
                        h2: ({ children, ...props }) => (
                            <h2 style={{
                                fontSize: '24px',
                                fontWeight: '600',
                                marginTop: '32px',
                                marginBottom: '16px',
                                color: currentTheme.text,
                                lineHeight: '1.3'
                            }} {...props}>
                                {children}
                            </h2>
                        ),
                        h3: ({ children, ...props }) => (
                            <h3 style={{
                                fontSize: '20px',
                                fontWeight: '600',
                                marginTop: '24px',
                                marginBottom: '12px',
                                color: currentTheme.text,
                                lineHeight: '1.4'
                            }} {...props}>
                                {children}
                            </h3>
                        ),
                        // Custom paragraph renderer
                        p: ({ children, ...props }) => (
                            <p style={{
                                marginBottom: '16px',
                                lineHeight: '1.7',
                                color: currentTheme.textSecondary
                            }} {...props}>
                                {children}
                            </p>
                        ),
                        // Custom code block renderer
                        code: ({ node, inline, className, children, ...props }) => {
                            const match = /language-(\w+)/.exec(className || '');
                            const language = match ? match[1] : 'text';

                            if (!inline) {
                                return (
                                    <CodeBlock
                                        language={language}
                                        runnable={language === 'javascript' || language === 'js'}
                                        id={`code-${Math.random().toString(36).substr(2, 9)}`}
                                        currentTheme={currentTheme}
                                    >
                                        {String(children).replace(/\n$/, '')}
                                    </CodeBlock>
                                );
                            }

                            return (
                                <code style={{
                                    backgroundColor: currentTheme.bgTertiary,
                                    padding: '2px 6px',
                                    borderRadius: '4px',
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontSize: '14px',
                                    color: currentTheme.accent
                                }} {...props}>
                                    {children}
                                </code>
                            );
                        },
                        // Custom list renderers
                        ul: ({ children, ...props }) => (
                            <ul style={{
                                marginBottom: '16px',
                                paddingLeft: '20px',
                                color: currentTheme.textSecondary
                            }} {...props}>
                                {children}
                            </ul>
                        ),
                        ol: ({ children, ...props }) => (
                            <ol style={{
                                marginBottom: '16px',
                                paddingLeft: '20px',
                                color: currentTheme.textSecondary
                            }} {...props}>
                                {children}
                            </ol>
                        ),
                        li: ({ children, ...props }) => (
                            <li style={{
                                marginBottom: '8px',
                                lineHeight: '1.6'
                            }} {...props}>
                                {children}
                            </li>
                        ),
                        // Custom blockquote renderer
                        blockquote: ({ children, ...props }) => (
                            <blockquote style={{
                                borderLeft: `4px solid ${currentTheme.accent}`,
                                paddingLeft: '16px',
                                margin: '20px 0',
                                fontStyle: 'italic',
                                color: currentTheme.textMuted,
                                backgroundColor: currentTheme.bgTertiary,
                                padding: '16px',
                                borderRadius: '8px'
                            }} {...props}>
                                {children}
                            </blockquote>
                        ),
                        // Custom link renderer
                        a: ({ children, href, ...props }) => (
                            <a
                                href={href}
                                style={{
                                    color: currentTheme.accent,
                                    textDecoration: 'underline',
                                    textDecorationColor: 'transparent',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.textDecorationColor = currentTheme.accent;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.textDecorationColor = 'transparent';
                                }}
                                {...props}
                            >
                                {children}
                            </a>
                        )
                    }}
                >
                    {content}
                </ReactMarkdown>
            </article>

            {/* Article Tags */}
            {metadata.tags && metadata.tags.length > 0 && (
                <div style={{
                    marginTop: '60px',
                    paddingTop: '30px',
                    borderTop: `1px solid ${currentTheme.border}`
                }}>
                    <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        marginBottom: '15px',
                        color: currentTheme.text
                    }}>
                        Tags
                    </h4>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {metadata.tags.map((tag, index) => (
                            <span
                                key={index}
                                style={{
                                    padding: '6px 12px',
                                    backgroundColor: currentTheme.bgTertiary,
                                    borderRadius: '16px',
                                    fontSize: '12px',
                                    color: currentTheme.textSecondary,
                                    border: `1px solid ${currentTheme.border}`
                                }}
                            >
                #{tag}
              </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Navigation Footer */}
            <div style={{
                marginTop: '60px',
                paddingTop: '30px',
                borderTop: `1px solid ${currentTheme.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ color: currentTheme.textMuted }}>
                    Have questions? Join our community discussions.
                </div>
                <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    backgroundColor: 'transparent',
                    border: `1px solid ${currentTheme.border}`,
                    borderRadius: '6px',
                    color: currentTheme.textSecondary,
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                }}>
                    Edit this page
                    <ArrowRight size={14} />
                </button>
            </div>
        </div>
    );
};

export default ArticleRenderer;