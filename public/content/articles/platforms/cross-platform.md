---
title: "Cross-Platform AI Development"
description: "Build AI-powered applications that work seamlessly across web, mobile, and desktop platforms."
author: "pub team"
date: "2025-01-15"
category: "platforms"
tags: ["cross-platform", "react-native", "electron", "ai"]
difficulty: "intermediate"
estimatedTime: "25 min read"
prerequisites: ["React knowledge", "Mobile development basics"]
---

# Cross-Platform AI Development

Modern AI applications need to work across multiple platforms. This guide shows you how to build once and deploy everywhere.

## Architecture Overview

A well-designed cross-platform AI app separates concerns:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web (React)   │    │ Mobile (RN)     │    │ Desktop (Electron) │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│  Shared UI Components & AI Logic        │    
├─────────────────────────────────────────┤
│  Platform Adapters (API, Storage)      │
├─────────────────────────────────────────┤
│  Core AI Services (LLM, Embeddings)    │
└─────────────────────────────────────────┘
```

## Shared AI Service Layer

Create a platform-agnostic AI service:

```javascript
// services/AIService.js
export class AIService {
  constructor(config = {}) {
    this.apiKey = config.apiKey;
    this.baseURL = config.baseURL || 'https://api.openai.com/v1';
    this.model = config.model || 'gpt-4';
  }

  async generateResponse(messages, options = {}) {
    const response = await fetch(`${this.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        ...options
      })
    });

    if (!response.ok) {
      throw new Error(`AI Service Error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  async generateEmbedding(text) {
    const response = await fetch(`${this.baseURL}/embeddings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: 'text-embedding-ada-002',
        input: text
      })
    });

    const data = await response.json();
    return data.data[0].embedding;
  }
}
```

## React Native Implementation

Build native mobile apps with AI capabilities:

```javascript
// mobile/AIChat.jsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { AIService } from '../services/AIService';

const AIChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  const aiService = new AIService({
    apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY
  });

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await aiService.generateResponse(newMessages);
      setMessages([...newMessages, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.messagesContainer}>
        {messages.map((message, index) => (
          <View key={index} style={[
            styles.message,
            message.role === 'user' ? styles.userMessage : styles.aiMessage
          ]}>
            <Text style={styles.messageText}>{message.content}</Text>
          </View>
        ))}
        {loading && <Text style={styles.loading}>AI is typing...</Text>}
      </ScrollView>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={input}
          onChangeText={setInput}
          placeholder="Type your message..."
          multiline
          maxHeight={100}
        />
        <TouchableOpacity 
          style={styles.sendButton} 
          onPress={sendMessage}
          disabled={loading}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  message: {
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageText: {
    fontSize: 16,
    color: '#333',
  },
  loading: {
    fontStyle: 'italic',
    color: '#666',
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  sendButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
};
```

## Electron Desktop App

Create a desktop version with enhanced features:

```javascript
// desktop/main.js
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { AIService } = require('../services/AIService');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('desktop/index.html');
}

app.whenReady().then(createWindow);

// Handle AI requests from renderer process
ipcMain.handle('ai-request', async (event, { messages, options }) => {
  try {
    const aiService = new AIService({
      apiKey: process.env.OPENAI_API_KEY
    });
    
    const response = await aiService.generateResponse(messages, options);
    return { success: true, data: response };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
```

## State Management Across Platforms

Use a shared state management solution:

```javascript
// store/aiStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AIService } from '../services/AIService';

export const useAIStore = create(
  persist(
    (set, get) => ({
      messages: [],
      loading: false,
      error: null,
      
      addMessage: (message) => 
        set((state) => ({ 
          messages: [...state.messages, message] 
        })),
      
      setLoading: (loading) => set({ loading }),
      
      setError: (error) => set({ error }),
      
      sendMessage: async (content, apiKey) => {
        const { messages } = get();
        const userMessage = { role: 'user', content };
        
        set((state) => ({ 
          messages: [...state.messages, userMessage],
          loading: true,
          error: null
        }));

        try {
          const aiService = new AIService({ apiKey });
          const response = await aiService.generateResponse([
            ...messages,
            userMessage
          ]);
          
          set((state) => ({
            messages: [...state.messages, { 
              role: 'assistant', 
              content: response 
            }],
            loading: false
          }));
        } catch (error) {
          set({ 
            error: error.message,
            loading: false
          });
        }
      },
      
      clearMessages: () => set({ messages: [] }),
    }),
    {
      name: 'ai-chat-storage',
    }
  )
);
```

## Platform-Specific Optimizations

Handle platform differences gracefully:

```javascript
// utils/platformUtils.js
export const getPlatform = () => {
  if (typeof window !== 'undefined') {
    if (window.electron) return 'electron';
    if (window.ReactNativeWebView) return 'react-native';
    return 'web';
  }
  return 'node';
};

export const getStorageAdapter = () => {
  const platform = getPlatform();
  
  switch (platform) {
    case 'electron':
      return require('electron-store');
    case 'react-native':
      return require('@react-native-async-storage/async-storage');
    default:
      return {
        setItem: (key, value) => localStorage.setItem(key, value),
        getItem: (key) => localStorage.getItem(key),
        removeItem: (key) => localStorage.removeItem(key),
      };
  }
};

export const getNetworkAdapter = () => {
  const platform = getPlatform();
  
  if (platform === 'react-native') {
    return require('@react-native-community/netinfo');
  }
  
  return {
    addEventListener: (callback) => {
      window.addEventListener('online', () => callback(true));
      window.addEventListener('offline', () => callback(false));
    },
    isConnected: () => navigator.onLine
  };
};
```

## Testing Across Platforms

Set up comprehensive testing:

```javascript
// __tests__/AIService.test.js
import { AIService } from '../services/AIService';

// Mock fetch for testing
global.fetch = jest.fn();

describe('AIService', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test('should generate response successfully', async () => {
    const mockResponse = {
      choices: [{ message: { content: 'Test response' } }]
    };
    
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const aiService = new AIService({ apiKey: 'test-key' });
    const response = await aiService.generateResponse([
      { role: 'user', content: 'Hello' }
    ]);

    expect(response).toBe('Test response');
    expect(fetch).toHaveBeenCalledWith(
      'https://api.openai.com/v1/chat/completions',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-key'
        })
      })
    );
  });

  test('should handle API errors', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
    });

    const aiService = new AIService({ apiKey: 'invalid-key' });
    
    await expect(
      aiService.generateResponse([{ role: 'user', content: 'Hello' }])
    ).rejects.toThrow('AI Service Error: 401');
  });
});
```

## Deployment Strategies

Deploy to multiple platforms efficiently:

```json
{
  "scripts": {
    "build:web": "next build",
    "build:mobile": "expo build:android && expo build:ios",
    "build:desktop": "electron-builder",
    "build:all": "npm run build:web && npm run build:mobile && npm run build:desktop",
    
    "dev:web": "next dev",
    "dev:mobile": "expo start",
    "dev:desktop": "electron .",
    
    "test:cross-platform": "jest --projects web mobile desktop"
  }
}
```

## Best Practices

1. **Separate concerns** with shared service layers
2. **Use platform adapters** for platform-specific features
3. **Implement proper error boundaries** for each platform
4. **Test thoroughly** across all target platforms
5. **Optimize bundle sizes** for each platform
6. **Handle offline scenarios** gracefully
7. **Maintain consistent UX** while respecting platform conventions

## Performance Considerations

- **Code splitting** for web builds
- **Lazy loading** of AI features
- **Efficient state management** across platforms
- **Proper caching strategies** for each platform
- **Network optimization** for mobile

This cross-platform approach ensures your AI application works seamlessly across web, mobile, and desktop while maintaining a single codebase for core functionality.