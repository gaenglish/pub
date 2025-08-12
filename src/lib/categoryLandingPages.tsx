// lib/categoryLandingPages.tsx
import React from 'react';
import { Zap, Code, Users, TrendingUp, Clock, Users as UsersIcon } from 'lucide-react';

interface LandingPageData {
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number }>;
  summary: string;
  keyTopics: string[];
  recentUpdates: {
    title: string;
    date: string;
    type: 'new' | 'updated';
    articleId: string;
  }[];
  trending: {
    title: string;
    description: string;
    articleId: string;
    readTime: string;
  }[];
  newsItems: {
    title: string;
    description: string;
    date: string;
    source?: string;
    url?: string;
  }[];
}

export const categoryLandingPages: Record<string, LandingPageData> = {
  'ai-fundamentals': {
    title: 'AI Fundamentals',
    description: 'Master the core concepts and techniques for AI-powered development',
    icon: Zap,
    summary: `
      Build a solid foundation in AI development with our comprehensive guides covering everything from 
      prompt engineering to vector databases. Whether you're integrating LLMs into your applications or 
      building sophisticated RAG systems, these fundamentals will set you up for success.
    `,
    keyTopics: [
      'Large Language Model Integration',
      'Prompt Engineering Techniques',
      'Vector Databases & Semantic Search',
      'AI-Assisted Debugging',
      'Embeddings & Similarity',
      'RAG (Retrieval-Augmented Generation)',
    ],
    recentUpdates: [
      {
        title: "Master Vector Databases: The Complete Developer's Guide",
        date: '2025-01-15',
        type: 'updated',
        articleId: 'ai-fundamentals-vector-databases',
      },
      {
        title: 'Prompt Engineering: The Art of AI Communication',
        date: '2025-01-15',
        type: 'updated',
        articleId: 'ai-fundamentals-prompt-engineering',
      },
      {
        title: 'Testing Dynamic Navigation',
        date: '2025-01-15',
        type: 'new',
        articleId: 'ai-fundamentals-testing-dynamic-nav',
      },
    ],
    trending: [
      {
        title: 'Master Vector Databases',
        description: 'Complete guide to building production vector search systems',
        articleId: 'ai-fundamentals-vector-databases',
        readTime: '25 min read',
      },
      {
        title: 'Prompt Engineering',
        description: 'The art of communicating effectively with AI models',
        articleId: 'ai-fundamentals-prompt-engineering',
        readTime: '20 min read',
      },
      {
        title: 'LLM Integration Patterns',
        description: 'Production-ready patterns for integrating LLMs',
        articleId: 'ai-fundamentals-llm-integration',
        readTime: '15 min read',
      },
    ],
    newsItems: [
      {
        title: 'OpenAI Launches o1 Models with Advanced Reasoning',
        description:
          'New OpenAI o1 models show breakthrough performance on complex reasoning tasks, revolutionizing AI development.',
        date: '2025-01-14',
        source: 'OpenAI Blog',
        url: 'https://openai.com',
      },
      {
        title: 'Vector Database Market Grows 47% in 2024',
        description:
          'Enterprise adoption of vector databases accelerates as companies build more AI applications.',
        date: '2025-01-08',
        source: 'AI Research Report',
      },
      {
        title: 'New Embedding Models Show 40% Performance Improvement',
        description:
          'Latest text-embedding-3 models from OpenAI deliver better semantic understanding at lower costs.',
        date: '2025-01-05',
        source: 'Tech News',
      },
    ],
  },

  platforms: {
    title: 'Platform Development',
    description: 'Build applications that work everywhere with modern cross-platform strategies',
    icon: Code,
    summary: `
      Navigate the complex landscape of multi-platform development with expert guidance on frameworks,
      deployment strategies, and best practices. From web to mobile to desktop, learn how to build
      applications that deliver consistent experiences across all platforms.
    `,
    keyTopics: [
      'Cross-Platform Frameworks',
      'Native Development Strategies',
      'Cloud Deployment & Scaling',
      'Mobile-First Design',
      'Progressive Web Apps',
      'Desktop Application Development',
    ],
    recentUpdates: [
      {
        title: 'Cloud Deployment Strategies',
        date: '2025-01-12',
        type: 'updated',
        articleId: 'platforms-cloud-deployment',
      },
      {
        title: 'Cross-Platform Frameworks Guide',
        date: '2025-01-10',
        type: 'new',
        articleId: 'platforms-cross-platform',
      },
    ],
    trending: [
      {
        title: 'Cross-Platform Frameworks',
        description: 'Compare React Native, Flutter, and other solutions',
        articleId: 'platforms-cross-platform',
        readTime: '18 min read',
      },
      {
        title: 'Cloud Deployment',
        description: 'Deploy and scale your applications in the cloud',
        articleId: 'platforms-cloud-deployment',
        readTime: '22 min read',
      },
      {
        title: 'Native Development',
        description: 'When and how to go native for mobile apps',
        articleId: 'platforms-native-development',
        readTime: '16 min read',
      },
    ],
    newsItems: [
      {
        title: 'React Native 0.73 Released with New Architecture',
        description:
          'Major update includes Fabric renderer and TurboModules for improved performance.',
        date: '2025-01-12',
        source: 'React Native Blog',
      },
      {
        title: 'Flutter 3.16 Adds Material 3 Design System',
        description: "Google's UI toolkit now supports the latest Material Design specifications.",
        date: '2025-01-08',
        source: 'Flutter Blog',
      },
      {
        title: 'Edge Computing Adoption Reaches 60% in Enterprise',
        description: 'More companies moving compute closer to users for better performance.',
        date: '2025-01-05',
        source: 'Cloud Industry Report',
      },
    ],
  },

  community: {
    title: 'Community',
    description: 'Connect, collaborate, and grow with the pub developer community',
    icon: Users,
    summary: `
      Join a thriving community of developers sharing knowledge, experiences, and best practices in 
      AI-powered development. Discover community resources, contribution guidelines, and ways to 
      connect with fellow developers building the future.
    `,
    keyTopics: [
      'Community Guidelines',
      'Contributing to pub',
      'Developer Stories',
      'Community Events',
      'Open Source Projects',
      'Knowledge Sharing',
    ],
    recentUpdates: [
      {
        title: 'Community Overview',
        date: '2025-01-15',
        type: 'new',
        articleId: 'community-overview',
      },
    ],
    trending: [
      {
        title: 'Community Overview',
        description: 'Learn about the pub community and how to get involved',
        articleId: 'community-overview',
        readTime: '5 min read',
      },
    ],
    newsItems: [
      {
        title: 'pub Community Reaches 10,000 Developers',
        description:
          'Our growing community continues to share knowledge and build amazing AI applications.',
        date: '2025-01-14',
        source: 'pub Team',
      },
      {
        title: 'Monthly Community Meetup: AI in Production',
        description: 'Join us for discussions on deploying AI applications at scale.',
        date: '2025-01-20',
        source: 'Community Events',
      },
      {
        title: 'New Contributor Program Launched',
        description:
          'Recognition and rewards for community members who contribute articles and code.',
        date: '2025-01-10',
        source: 'pub Announcements',
      },
    ],
  },
};

interface ThemeColors {
  bg: string;
  bgSecondary: string;
  bgTertiary: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  accent: string;
  accentSecondary: string;
  codeBg: string;
}

interface LandingPageProps {
  categoryId: string;
  currentTheme: ThemeColors;
  onArticleSelect: (articleId: string) => void;
  isMobile: boolean;
}

export const CategoryLandingPage: React.FC<LandingPageProps> = ({
  categoryId,
  currentTheme,
  onArticleSelect,
  isMobile,
}) => {
  const landingData = categoryLandingPages[categoryId];

  if (!landingData) {
    return null;
  }

  const IconComponent = landingData.icon;

  return (
    <div
      style={{
        padding: isMobile ? '20px' : '40px',
        maxWidth: '1000px',
        margin: '0 auto',
      }}
    >
      {/* Header Section */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '40px',
          paddingBottom: '30px',
          borderBottom: `1px solid ${currentTheme.border}`,
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            backgroundColor: `${currentTheme.accent}20`,
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ color: currentTheme.accent }}>
            <IconComponent size={40} />
          </div>
        </div>
        <div>
          <h1
            style={{
              fontSize: isMobile ? '28px' : '36px',
              fontWeight: '800',
              color: currentTheme.text,
              marginBottom: '8px',
            }}
          >
            {landingData.title}
          </h1>
          <p
            style={{
              fontSize: '18px',
              color: currentTheme.textSecondary,
              margin: '0',
            }}
          >
            {landingData.description}
          </p>
        </div>
      </div>

      {/* Summary Section */}
      <div
        style={{
          backgroundColor: currentTheme.bgSecondary,
          padding: '30px',
          borderRadius: '12px',
          marginBottom: '40px',
          border: `1px solid ${currentTheme.border}`,
        }}
      >
        <p
          style={{
            fontSize: '16px',
            lineHeight: '1.6',
            color: currentTheme.textSecondary,
            margin: '0',
          }}
        >
          {landingData.summary.trim()}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr',
          gap: '40px',
          marginBottom: '40px',
        }}
      >
        {/* Key Topics */}
        <div>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: '700',
              color: currentTheme.text,
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div style={{ color: currentTheme.accent }}>
              <IconComponent size={24} />
            </div>
            Key Topics
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
              gap: '12px',
            }}
          >
            {landingData.keyTopics.map((topic, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: currentTheme.bgTertiary,
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: `1px solid ${currentTheme.border}`,
                  fontSize: '14px',
                  fontWeight: '500',
                  color: currentTheme.text,
                }}
              >
                {topic}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Updates */}
        <div>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: '700',
              color: currentTheme.text,
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <Clock size={24} color={currentTheme.accent} />
            Recent Updates
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {landingData.recentUpdates.map((update, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: currentTheme.bgTertiary,
                  padding: '16px',
                  borderRadius: '8px',
                  border: `1px solid ${currentTheme.border}`,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onClick={() => onArticleSelect(update.articleId)}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = currentTheme.bgSecondary;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = currentTheme.bgTertiary;
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '8px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      padding: '2px 6px',
                      backgroundColor: update.type === 'new' ? '#10b981' : currentTheme.accent,
                      color: 'white',
                      borderRadius: '4px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                    }}
                  >
                    {update.type}
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      color: currentTheme.textMuted,
                    }}
                  >
                    {update.date}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: currentTheme.text,
                    lineHeight: '1.4',
                  }}
                >
                  {update.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trending Articles */}
      <div style={{ marginBottom: '40px' }}>
        <h2
          style={{
            fontSize: '24px',
            fontWeight: '700',
            color: currentTheme.text,
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <TrendingUp size={24} color={currentTheme.accent} />
          Trending Articles
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {landingData.trending.map((article, index) => (
            <div
              key={index}
              style={{
                backgroundColor: currentTheme.bgSecondary,
                padding: '24px',
                borderRadius: '12px',
                border: `1px solid ${currentTheme.border}`,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onClick={() => onArticleSelect(article.articleId)}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: currentTheme.text,
                  marginBottom: '8px',
                }}
              >
                {article.title}
              </h3>
              <p
                style={{
                  fontSize: '14px',
                  color: currentTheme.textSecondary,
                  marginBottom: '12px',
                  lineHeight: '1.4',
                }}
              >
                {article.description}
              </p>
              <div
                style={{
                  fontSize: '12px',
                  color: currentTheme.textMuted,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Clock size={12} />
                {article.readTime}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* News & Updates */}
      <div>
        <h2
          style={{
            fontSize: '24px',
            fontWeight: '700',
            color: currentTheme.text,
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <UsersIcon size={24} color={currentTheme.accent} />
          Industry News
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {landingData.newsItems.map((news, index) => (
            <div
              key={index}
              style={{
                backgroundColor: currentTheme.bgSecondary,
                padding: '20px',
                borderRadius: '8px',
                border: `1px solid ${currentTheme.border}`,
                cursor: news.url ? 'pointer' : 'default',
              }}
              onClick={() => news.url && window.open(news.url, '_blank')}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '8px',
                }}
              >
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: currentTheme.text,
                    margin: '0',
                    flex: '1',
                  }}
                >
                  {news.title}
                </h3>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      color: currentTheme.textMuted,
                    }}
                  >
                    {news.date}
                  </span>
                  {news.source && (
                    <span
                      style={{
                        fontSize: '11px',
                        padding: '2px 6px',
                        backgroundColor: currentTheme.bgTertiary,
                        color: currentTheme.textSecondary,
                        borderRadius: '4px',
                      }}
                    >
                      {news.source}
                    </span>
                  )}
                </div>
              </div>
              <p
                style={{
                  fontSize: '14px',
                  color: currentTheme.textSecondary,
                  lineHeight: '1.4',
                  margin: '0',
                }}
              >
                {news.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
