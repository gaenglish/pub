'use client';

import React, { memo } from 'react';
import { Star, ArrowRight, Code, Zap } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';

interface HomePageProps {
  isMobile: boolean;
  onSectionChange: (section: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ isMobile, onSectionChange }) => {
  const { currentTheme } = useTheme();
  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          marginBottom: '80px',
          minHeight: '500px',
        }}
      >
        <div>
          <div
            style={{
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
              letterSpacing: '0.5px',
            }}
          >
            <Star size={16} />
            Modern AI Development
          </div>
          <h1
            style={{
              fontSize: isMobile ? '32px' : '48px',
              fontWeight: '800',
              lineHeight: '1.1',
              marginBottom: '20px',
              color: currentTheme.text,
            }}
          >
            Welcome to{' '}
            <span style={{ color: currentTheme.accent, fontFamily: 'JetBrains Mono, monospace' }}>
              pub
            </span>
          </h1>
          <p
            style={{
              fontSize: '18px',
              lineHeight: '1.6',
              color: currentTheme.textSecondary,
              marginBottom: '30px',
            }}
          >
            The definitive resource for AI-powered development. Interactive documentation, working
            code examples, and cutting-edge techniques for the modern developer.
          </p>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <button
              onClick={() => onSectionChange('ai-fundamentals')}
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
                cursor: 'pointer',
              }}
            >
              Get Started
              <ArrowRight size={16} />
            </button>
            <button
              style={{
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
                cursor: 'pointer',
              }}
            >
              <Code size={16} />
              View Examples
            </button>
          </div>
        </div>
        <div>
          <div
            style={{
              backgroundColor: currentTheme.codeBg,
              border: `1px solid ${currentTheme.border}`,
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                backgroundColor: currentTheme.bgTertiary,
                borderBottom: `1px solid ${currentTheme.border}`,
                fontSize: '12px',
                color: currentTheme.textSecondary,
              }}
            >
              <div style={{ display: 'flex', gap: '6px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#ff5f56',
                  }}
                ></span>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#ffbd2e',
                  }}
                ></span>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#27ca3f',
                  }}
                ></span>
              </div>
              <span>ai-assistant.js</span>
            </div>
            <div
              style={{
                padding: '20px',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '13px',
                lineHeight: '1.5',
                color: currentTheme.text,
              }}
            >
              <span style={{ color: '#6a9955' }}>{`// AI-powered development made simple`}</span>
              <br />
              <span style={{ color: '#569cd6' }}>const</span>{' '}
              <span style={{ color: '#dcdcaa' }}>OPENAI_API_URL</span> ={' '}
              <span
                style={{ color: '#ce9178' }}
              >{`'https://api.openai.com/v1/chat/completions'`}</span>
              ;<br />
              <br />
              <span style={{ color: '#569cd6' }}>const</span>{' '}
              <span style={{ color: '#dcdcaa' }}>generateCode</span> ={' '}
              <span style={{ color: '#569cd6' }}>async</span> (prompt, apiKey) =&gt; &#123;
              <br />
              &nbsp;&nbsp;<span style={{ color: '#569cd6' }}>const</span> response ={' '}
              <span style={{ color: '#569cd6' }}>await</span> fetch(OPENAI_API_URL, {'{'}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;method: <span style={{ color: '#ce9178' }}>{`'POST'`}</span>,
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;headers: {'{'}{' '}
              <span style={{ color: '#ce9178' }}>{`'Authorization'`}</span>:{' '}
              <span style={{ color: '#ce9178' }}>{`'Bearer '`}</span> + apiKey {'}'}
              <br />
              &nbsp;&nbsp;{'}'})<br />
              &nbsp;&nbsp;<span style={{ color: '#569cd6' }}>return</span> response.json()
              <br />
              {'}'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2
            style={{
              fontSize: '32px',
              fontWeight: '700',
              marginBottom: '15px',
              color: currentTheme.text,
            }}
          >
            Why Developers Choose pub
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: currentTheme.textSecondary,
            }}
          >
            Everything you need for modern AI-powered development
          </p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
          }}
        >
          {[
            {
              icon: Zap,
              title: 'Interactive Examples',
              desc: 'Every code snippet is runnable. Test, modify, and learn by doing.',
            },
            {
              icon: Code,
              title: 'Multi-Platform',
              desc: 'Web, mobile, desktop, cloud - comprehensive coverage for all platforms.',
            },
            {
              icon: Star,
              title: 'AI-First',
              desc: 'Cutting-edge AI coding techniques and LLM integration patterns.',
            },
          ].map((feature, i) => (
            <div
              key={i}
              style={{
                backgroundColor: currentTheme.bgSecondary,
                padding: '30px',
                borderRadius: '12px',
                border: `1px solid ${currentTheme.border}`,
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: currentTheme.accent,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  color: 'white',
                }}
              >
                <feature.icon size={24} />
              </div>
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: currentTheme.text,
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  color: currentTheme.textSecondary,
                  lineHeight: '1.6',
                }}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default memo(HomePage);
