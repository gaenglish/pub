// components/PubWebsite.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Search, Moon, Sun, Play, Copy, Check, Menu, X, ChevronRight, Book, Code, Zap, Users, Star, ArrowRight, FileText } from 'lucide-react';
import { loadArticle } from '@/lib/articleLoader';
import ArticleRenderer from './ArticleRenderer';
import CodeBlock from './CodeBlock';
import { generateNavigation, NavigationItem } from '@/lib/navigation';
import { searchArticles, SearchResult } from '@/lib/searchUtils';
import { CategoryLandingPage, categoryLandingPages } from '@/lib/categoryLandingPages';
import Link from 'next/link';

interface PubWebsiteProps {
    initialSection?: string;
    initialArticle?: {
        metadata: { title: string; description?: string };
        content: string;
    } | null;
}

export default function PubWebsite({ initialSection, initialArticle }: PubWebsiteProps = {}) {
    const [darkMode, setDarkMode] = useState(() => {
        // Check if localStorage is available (client-side)
        if (typeof window !== 'undefined') {
            const savedMode = localStorage.getItem('darkMode');
            // Return saved preference or default to true if not found
            return savedMode !== null ? savedMode === 'true' : true;
        }
        return true; // Default to dark mode on server-side rendering
    });
    const [activeSection, setActiveSection] = useState(initialSection || 'home');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [copiedCode, setCopiedCode] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const searchContainerRef = React.useRef<HTMLDivElement>(null);
    const [currentArticle, setCurrentArticle] = useState<{
        metadata: { title: string; description?: string };
        content: string;
    } | null>(initialArticle || null);
    const [loading, setLoading] = useState(false);
    const [navigation, setNavigation] = useState<NavigationItem[]>([]);
    const [navigationLoading, setNavigationLoading] = useState(true);
    const [showCategoryLanding, setShowCategoryLanding] = useState(false);

    const toggleTheme = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        // Save preference to localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem('darkMode', String(newMode));
        }
    };

    const copyCode = (code: string, id: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(id);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    // Load article when section changes
    useEffect(() => {
        if (activeSection !== 'home') {
            // Check if this is a category landing page
            const isCategoryLanding = categoryLandingPages.hasOwnProperty(activeSection);
            
            if (isCategoryLanding) {
                setShowCategoryLanding(true);
                setCurrentArticle(null);
            } else {
                setShowCategoryLanding(false);
                // If we're on initial render and have initialArticle, don't reload
                if (initialArticle && activeSection === initialSection) {
                    // Article is already set in state from initialArticle
                } else {
                    loadArticleContent(activeSection);
                }
            }
        } else {
            setShowCategoryLanding(false);
            setCurrentArticle(null);
        }
        // Hide search results when changing sections
        setShowSearchResults(false);
    }, [activeSection, initialArticle, initialSection]);
    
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
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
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
    
    // Handle responsive behavior after hydration
    const [isMobile, setIsMobile] = useState(false);
    const [isTablet, setIsTablet] = useState(false);
    
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
            setIsTablet(window.innerWidth <= 1024);
        };
        
        // Set initial values
        handleResize();
        
        // Add event listener
        window.addEventListener('resize', handleResize);
        
        // Clean up
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Load dynamic navigation
    useEffect(() => {
        const loadNavigation = async () => {
            try {
                const nav = await generateNavigation();
                setNavigation(nav);
            } catch (error) {
                console.error('Failed to load navigation:', error);
                // Fallback to minimal navigation
                setNavigation([{ id: 'home', label: 'Home', icon: Book }]);
            } finally {
                setNavigationLoading(false);
            }
        };

        loadNavigation();
    }, []);

    const loadArticleContent = async (sectionId: string) => {
        setLoading(true);
        try {
            const article = await loadArticle(sectionId);
            setCurrentArticle(article);
        } catch (error) {
            console.error('Failed to load article:', error);
            setCurrentArticle({
                metadata: { title: 'Article Not Found', description: 'This article is coming soon!' },
                content: '# Coming Soon\n\nThis section is under construction. Check back soon!'
            });
        } finally {
            setLoading(false);
        }
    };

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
            codeBg: '#1a1a1a'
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
            codeBg: '#f8f9fa'
        }
    };

    const currentTheme = darkMode ? theme.dark : theme.light;

    const renderHome = () => (
        <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                gap: '60px',
                alignItems: 'center',
                marginBottom: '80px',
                minHeight: '500px'
            }}>
                <div>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        backgroundColor: `${currentTheme.accent}20`,
                        color: currentTheme.accent,
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        marginBottom: '20px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                    }}>
                        <Star size={16} />
                        Modern AI Development
                    </div>
                    <h1 style={{
                        fontSize: isMobile ? '32px' : '48px',
                        fontWeight: '800',
                        lineHeight: '1.1',
                        marginBottom: '20px',
                        color: currentTheme.text
                    }}>
                        Welcome to <span style={{ color: currentTheme.accent, fontFamily: 'JetBrains Mono, monospace' }}>pub</span>
                    </h1>
                    <p style={{
                        fontSize: '18px',
                        lineHeight: '1.6',
                        color: currentTheme.textSecondary,
                        marginBottom: '30px'
                    }}>
                        The definitive resource for AI-powered development. Interactive documentation,
                        working code examples, and cutting-edge techniques for the modern developer.
                    </p>
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <button
                            onClick={() => setActiveSection('ai-fundamentals')}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '12px 24px',
                                backgroundColor: `${currentTheme.accent}cc`,
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '14px',
                                cursor: 'pointer'
                            }}
                        >
                            Get Started
                            <ArrowRight size={16} />
                        </button>
                        <button style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '12px 24px',
                            backgroundColor: currentTheme.bgTertiary,
                            color: currentTheme.text,
                            border: `1px solid ${currentTheme.border}`,
                            borderRadius: '8px',
                            fontWeight: '600',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}>
                            <Code size={16} />
                            View Examples
                        </button>
                    </div>
                </div>
                <div>
                    <div style={{
                        backgroundColor: currentTheme.codeBg,
                        border: `1px solid ${currentTheme.border}`,
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '12px 16px',
                            backgroundColor: currentTheme.bgTertiary,
                            borderBottom: `1px solid ${currentTheme.border}`,
                            fontSize: '12px',
                            color: currentTheme.textSecondary
                        }}>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff5f56' }}></span>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffbd2e' }}></span>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#27ca3f' }}></span>
                            </div>
                            <span>ai-assistant.js</span>
                        </div>
                        <div style={{
                            padding: '20px',
                            fontFamily: 'JetBrains Mono, monospace',
                            fontSize: '13px',
                            lineHeight: '1.5',
                            color: currentTheme.text
                        }}>
                            <span style={{ color: '#6a9955' }}>// AI-powered development made simple</span><br/>
                            <span style={{ color: '#569cd6' }}>const</span> <span style={{ color: '#dcdcaa' }}>OPENAI_API_URL</span> = <span style={{ color: '#ce9178' }}>'https://api.openai.com/v1/chat/completions'</span>;<br/>
                            <br/>
                            <span style={{ color: '#569cd6' }}>const</span> <span style={{ color: '#dcdcaa' }}>generateCode</span> = <span style={{ color: '#569cd6' }}>async</span> (prompt, apiKey) =&gt; &#123;<br/>
                            &nbsp;&nbsp;<span style={{ color: '#569cd6' }}>const</span> response = <span style={{ color: '#569cd6' }}>await</span> fetch(OPENAI_API_URL, {'{'}<br/>
                            &nbsp;&nbsp;&nbsp;&nbsp;method: <span style={{ color: '#ce9178' }}>'POST'</span>,<br/>
                            &nbsp;&nbsp;&nbsp;&nbsp;headers: {'{'} <span style={{ color: '#ce9178' }}>'Authorization'</span>: <span style={{ color: '#ce9178' }}>'Bearer '</span> + apiKey {'}'}<br/>
                            &nbsp;&nbsp;{'}'})<br/>
                            &nbsp;&nbsp;<span style={{ color: '#569cd6' }}>return</span> response.json()<br/>
                            {'}'}
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ marginBottom: '80px' }}>
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <h2 style={{
                        fontSize: '32px',
                        fontWeight: '700',
                        marginBottom: '15px',
                        color: currentTheme.text
                    }}>
                        Why Developers Choose pub
                    </h2>
                    <p style={{
                        fontSize: '16px',
                        color: currentTheme.textSecondary
                    }}>
                        Everything you need for modern AI-powered development
                    </p>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px'
                }}>
                    {[
                        { icon: Zap, title: 'Interactive Examples', desc: 'Every code snippet is runnable. Test, modify, and learn by doing.' },
                        { icon: Code, title: 'Multi-Platform', desc: 'Web, mobile, desktop, cloud - comprehensive coverage for all platforms.' },
                        { icon: Star, title: 'AI-First', desc: 'Cutting-edge AI coding techniques and LLM integration patterns.' }
                    ].map((feature, i) => (
                        <div key={i} style={{
                            backgroundColor: currentTheme.bgSecondary,
                            padding: '30px',
                            borderRadius: '12px',
                            border: `1px solid ${currentTheme.border}`
                        }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                backgroundColor: currentTheme.accent,
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '20px',
                                color: 'white'
                            }}>
                                <feature.icon size={24} />
                            </div>
                            <h3 style={{
                                fontSize: '18px',
                                fontWeight: '600',
                                marginBottom: '12px',
                                color: currentTheme.text
                            }}>
                                {feature.title}
                            </h3>
                            <p style={{
                                color: currentTheme.textSecondary,
                                lineHeight: '1.6'
                            }}>
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        if (activeSection === 'home') {
            return renderHome();
        }

        // Show category landing page if applicable
        if (showCategoryLanding) {
            return (
                <CategoryLandingPage
                    categoryId={activeSection}
                    currentTheme={currentTheme}
                    onArticleSelect={(articleId) => setActiveSection(articleId)}
                    isMobile={isMobile}
                />
            );
        }

        if (loading) {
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
                    <h2 style={{
                        fontSize: '28px',
                        fontWeight: '600',
                        marginBottom: '15px',
                        color: currentTheme.text
                    }}>
                        Coming Soon
                    </h2>
                    <p style={{ color: currentTheme.textSecondary }}>
                        This section is under construction. Check back soon!
                    </p>
                </div>
            </div>
        );
    };

    return (
        <div style={{
            minHeight: '100vh',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
            backgroundColor: currentTheme.bg,
            color: currentTheme.text
        }}>
            {/* Header */}
            <header style={{
                position: 'fixed',
                top: '0',
                left: '0',
                right: '0',
                height: '60px',
                backgroundColor: currentTheme.bgSecondary,
                borderBottom: `1px solid ${currentTheme.border}`,
                zIndex: 1000,
                backdropFilter: 'blur(10px)'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '100%',
                    padding: '0 20px',
                    maxWidth: '1400px',
                    margin: '0 auto'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <button
                            style={{
                                display: isTablet ? 'block' : 'none',
                                background: 'none',
                                border: 'none',
                                color: currentTheme.text,
                                cursor: 'pointer',
                                padding: '8px',
                                borderRadius: '6px'
                            }}
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                        <Link
                            href="/"
                            onClick={() => setActiveSection('home')}
                            style={{
                                fontSize: '24px',
                                fontWeight: '700',
                                fontFamily: 'JetBrains Mono, monospace',
                                color: currentTheme.accent,
                                cursor: 'pointer',
                                textDecoration: 'none'
                            }}
                        >
                            pub
                        </Link>
                    </div>

                    <div 
                        ref={searchContainerRef}
                        style={{
                        flex: 1,
                        maxWidth: '500px',
                        margin: '0 40px',
                        position: 'relative'
                    }}>
                        <Search style={{
                            position: 'absolute',
                            left: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: currentTheme.textMuted,
                            width: '18px',
                            height: '18px'
                        }} />
                        <input
                            type="text"
                            placeholder="Search documentation..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '10px 12px 10px 40px',
                                backgroundColor: currentTheme.bg,
                                border: `1px solid ${currentTheme.border}`,
                                borderRadius: showSearchResults ? '8px 8px 0 0' : '8px',
                                color: currentTheme.text,
                                fontSize: '14px'
                            }}
                        />
                        
                        {/* Search Results Dropdown */}
                        {showSearchResults && (
                            <div style={{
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
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                            }}>
                                {isSearching ? (
                                    <div style={{ padding: '15px', textAlign: 'center', color: currentTheme.textSecondary }}>
                                        Searching...
                                    </div>
                                ) : searchResults.length === 0 ? (
                                    <div style={{ padding: '15px', textAlign: 'center', color: currentTheme.textSecondary }}>
                                        No results found
                                    </div>
                                ) : (
                                    <div>
                                        {searchResults.map((result, index) => (
                                            <div 
                                                key={result.id}
                                                onClick={() => {
                                                    setActiveSection(result.id);
                                                    setSearchQuery('');
                                                }}
                                                style={{
                                                    padding: '12px 15px',
                                                    borderBottom: index < searchResults.length - 1 ? `1px solid ${currentTheme.border}` : 'none',
                                                    cursor: 'pointer',
                                                    transition: 'background-color 0.2s',
                                                    backgroundColor: currentTheme.bg,
                                                    ':hover': {
                                                        backgroundColor: currentTheme.bgSecondary
                                                    }
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = currentTheme.bgSecondary;
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = currentTheme.bg;
                                                }}
                                            >
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                    <FileText size={16} style={{ color: currentTheme.accent }} />
                                                    <div style={{ 
                                                        fontWeight: '600', 
                                                        color: currentTheme.text,
                                                        fontSize: '14px'
                                                    }}>
                                                        {result.title}
                                                    </div>
                                                </div>
                                                
                                                {result.description && (
                                                    <div style={{ 
                                                        fontSize: '12px', 
                                                        color: currentTheme.textSecondary,
                                                        marginBottom: '6px',
                                                        marginLeft: '24px'
                                                    }}>
                                                        {result.description}
                                                    </div>
                                                )}
                                                
                                                <div style={{ 
                                                    fontSize: '12px', 
                                                    color: currentTheme.textMuted,
                                                    marginLeft: '24px'
                                                }}>
                                                    {result.excerpt.replace(/\.\.\./g, '…')}
                                                </div>
                                                
                                                <div style={{
                                                    display: 'inline-block',
                                                    fontSize: '11px',
                                                    padding: '2px 6px',
                                                    backgroundColor: `${currentTheme.accent}20`,
                                                    color: currentTheme.accent,
                                                    borderRadius: '4px',
                                                    marginTop: '8px',
                                                    marginLeft: '24px'
                                                }}>
                                                    {result.category}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div>
                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: currentTheme.text,
                                cursor: 'pointer',
                                padding: '8px',
                                borderRadius: '6px'
                            }}
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    </div>
                </div>
            </header>

            <div style={{ display: 'flex', marginTop: '60px', minHeight: 'calc(100vh - 60px)' }}>
                {/* Sidebar */}
                <aside style={{
                    width: '280px',
                    backgroundColor: currentTheme.bgSecondary,
                    borderRight: `1px solid ${currentTheme.border}`,
                    padding: '30px 0',
                    position: isTablet ? 'absolute' : 'fixed',
                    left: isTablet && !sidebarOpen ? '-280px' : '0',
                    top: '60px',
                    bottom: '0',
                    overflowY: 'auto',
                    transition: 'left 0.3s ease',
                    zIndex: 999
                }}>
                    <nav style={{ padding: '0 20px' }}>
                        {navigationLoading ? (
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: '40px 20px',
                                color: currentTheme.textSecondary
                            }}>
                                Loading navigation...
                            </div>
                        ) : (
                            navigation.map((item: NavigationItem) => (
                            <div key={item.id} style={{ marginBottom: '8px' }}>
                                {item.id === 'home' ? (
                                    <Link href="/" 
                                        onClick={() => {
                                            setActiveSection(item.id);
                                            setSidebarOpen(false);
                                        }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            width: '100%',
                                            padding: '12px 16px',
                                            background: activeSection === item.id ? `${currentTheme.accent}20` : 'none',
                                            border: 'none',
                                            color: activeSection === item.id ? currentTheme.accent : currentTheme.textSecondary,
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            fontWeight: '500',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        {item.icon && <item.icon size={16} />}
                                        <span>{item.label}</span>
                                    </Link>
                                ) : (
                                    <Link
                                        href={`/articles/${item.id}`}
                                        onClick={() => {
                                            setActiveSection(item.id);
                                            setSidebarOpen(false);
                                        }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            width: '100%',
                                            padding: '12px 16px',
                                            background: activeSection === item.id ? `${currentTheme.accent}20` : 'none',
                                            border: 'none',
                                            color: activeSection === item.id ? currentTheme.accent : currentTheme.textSecondary,
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            fontWeight: '500',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        {item.icon && <item.icon size={16} />}
                                        <span>{item.label}</span>
                                    </Link>
                                )}
                                {item.children && (
                                    <div style={{ marginLeft: '28px', marginTop: '4px' }}>
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.id}
                                                href={`/articles/${child.id}`}
                                                onClick={() => {
                                                    setActiveSection(child.id);
                                                    setSidebarOpen(false);
                                                }}
                                                style={{
                                                    display: 'block',
                                                    width: '100%',
                                                    padding: '8px 16px',
                                                    background: activeSection === child.id ? `${currentTheme.accent}20` : 'none',
                                                    border: 'none',
                                                    color: activeSection === child.id ? currentTheme.accent : currentTheme.textMuted,
                                                    textAlign: 'left',
                                                    cursor: 'pointer',
                                                    borderRadius: '6px',
                                                    fontSize: '13px',
                                                    marginBottom: '2px',
                                                    textDecoration: 'none'
                                                }}
                                            >
                                                {child.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))
                        )}
                    </nav>
                </aside>

                {/* Main Content */}
                <main style={{
                    flex: 1,
                    marginLeft: isTablet ? '0' : '280px',
                    minHeight: 'calc(100vh - 60px)'
                }}>
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}