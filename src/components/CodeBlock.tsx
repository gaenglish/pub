// components/CodeBlock.tsx
'use client';

import React, { useState } from 'react';
import { Play, Copy, Check } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { 
  vscDarkPlus, 
  vs 
} from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { ThemeType, themes } from './theme/ThemeContext';

interface CodeBlockProps {
  children: string;
  language?: string;
  runnable?: boolean;
  id: string;
  currentTheme: ThemeType;
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  children,
  language = 'javascript',
  runnable = false,
  id,
  currentTheme,
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setOutput('✨ Code executed successfully!\n> Hello from pub!');
      setIsRunning(false);
    }, 1500);
  };

  const getLanguageColor = (lang: string) => {
    const colors: { [key: string]: string } = {
      javascript: '#f7df1e',
      typescript: '#3178c6',
      python: '#3776ab',
      bash: '#4eaa25',
      json: '#292929',
      html: '#e34c26',
      css: '#1572b6',
      jsx: '#61dafb',
      tsx: '#61dafb',
      java: '#007396',
      csharp: '#239120',
      cpp: '#f34b7d',
      go: '#00ADD8',
      ruby: '#CC342D',
      rust: '#DEA584',
      kotlin: '#A97BFF',
      swift: '#F05138',
      php: '#777BB4',
      scala: '#DC322F',
      haskell: '#5D4F85',
      perl: '#39457E',
      r: '#276DC3',
      dart: '#0175C2',
      yaml: '#CB171E',
      xml: '#F16529',
      sql: '#E38C00',
      markdown: '#083fa1',
      dockerfile: '#0db7ed',
      shell: '#89e051',
      powershell: '#012456',
      graphql: '#E10098',
    };
    return colors[lang.toLowerCase()] || currentTheme.textMuted;
  };

  return (
    <div
      style={{
        margin: '25px 0',
        borderRadius: '12px',
        overflow: 'hidden',
        border: `1px solid ${currentTheme.border}`,
        backgroundColor: currentTheme.codeBg,
      }}
    >
      {/* Code Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          backgroundColor: currentTheme.bgTertiary,
          borderBottom: `1px solid ${currentTheme.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: getLanguageColor(language),
            }}
          />
          <span
            style={{
              fontSize: '12px',
              fontWeight: '600',
              color: currentTheme.textMuted,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {language}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {runnable && (
            <button
              onClick={runCode}
              disabled={isRunning}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 10px',
                backgroundColor: currentTheme.bg,
                border: `1px solid ${currentTheme.border}`,
                borderRadius: '6px',
                color: isRunning ? currentTheme.accentSecondary : currentTheme.textSecondary,
                fontSize: '12px',
                cursor: isRunning ? 'not-allowed' : 'pointer',
                opacity: isRunning ? 0.5 : 1,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                if (!isRunning) {
                  e.currentTarget.style.borderColor = currentTheme.accentSecondary;
                  e.currentTarget.style.color = currentTheme.accentSecondary;
                }
              }}
              onMouseLeave={e => {
                if (!isRunning) {
                  e.currentTarget.style.borderColor = currentTheme.border;
                  e.currentTarget.style.color = currentTheme.textSecondary;
                }
              }}
            >
              <Play size={14} />
              {isRunning ? 'Running...' : 'Run'}
            </button>
          )}

          <button
            onClick={copyCode}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 10px',
              backgroundColor: currentTheme.bg,
              border: `1px solid ${currentTheme.border}`,
              borderRadius: '6px',
              color: copied ? currentTheme.accent : currentTheme.textSecondary,
              fontSize: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              if (!copied) {
                e.currentTarget.style.borderColor = currentTheme.accent;
                e.currentTarget.style.color = currentTheme.accent;
              }
            }}
            onMouseLeave={e => {
              if (!copied) {
                e.currentTarget.style.borderColor = currentTheme.border;
                e.currentTarget.style.color = currentTheme.textSecondary;
              }
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Code Content */}
      <div style={{ margin: '0', overflowX: 'auto' }}>
        <SyntaxHighlighter
          language={language.toLowerCase()}
          style={currentTheme.bg === themes.dark.bg ? vscDarkPlus : vs}
          customStyle={{
            margin: '0',
            padding: '20px',
            backgroundColor: 'transparent',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '14px',
            lineHeight: '1.5',
            borderRadius: '0',
          }}
          wrapLines={true}
          wrapLongLines={true}
        >
          {children}
        </SyntaxHighlighter>
      </div>

      {/* Code Output */}
      {output && (
        <div
          style={{
            borderTop: `1px solid ${currentTheme.border}`,
            backgroundColor: currentTheme.bgSecondary,
          }}
        >
          <div
            style={{
              padding: '8px 16px',
              fontSize: '12px',
              fontWeight: '600',
              color: currentTheme.textMuted,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderBottom: `1px solid ${currentTheme.border}`,
            }}
          >
            Output:
          </div>
          <pre
            style={{
              padding: '16px',
              margin: '0',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '13px',
              color: currentTheme.accentSecondary,
              backgroundColor: currentTheme.bg,
              whiteSpace: 'pre-wrap',
            }}
          >
            {output}
          </pre>
        </div>
      )}
    </div>
  );
};

export default CodeBlock;
