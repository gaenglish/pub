'use client';

import React from 'react';
import { useTheme } from '../theme/ThemeContext';

interface LoadingStateProps {
  message?: string;
}

const LoadingState: React.FC<LoadingStateProps> = ({ message = 'Loading article...' }) => {
  const { currentTheme } = useTheme();
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        color: currentTheme.textSecondary,
      }}
    >
      {message}
    </div>
  );
};

export default LoadingState;
