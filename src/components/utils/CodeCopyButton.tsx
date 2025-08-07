'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { ThemeType } from '../theme/ThemeContext';

interface CodeCopyButtonProps {
  code: string;
  id: string;
  currentTheme: ThemeType;
}

const CodeCopyButton: React.FC<CodeCopyButtonProps> = ({ code, id, currentTheme }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copyCode}
      aria-label="Copy code to clipboard"
      style={{
        position: 'absolute',
        top: '12px',
        right: '12px',
        background: 'none',
        border: 'none',
        color: copied ? currentTheme.accentSecondary : currentTheme.textMuted,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4px',
        borderRadius: '4px',
        transition: 'color 0.2s',
      }}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
};

export default CodeCopyButton;
