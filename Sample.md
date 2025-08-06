# Sample Articles

Create these files in your `public/content/articles/` directory:

## public/content/articles/ai-fundamentals/llm-integration.md

```markdown
---
title: "LLM Integration Patterns"
description: "Learn how to seamlessly integrate Large Language Models into your applications with production-ready patterns and best practices."
author: "pub team"
date: "2025-01-15"
category: "ai-fundamentals"
tags: ["ai", "llm", "openai", "integration"]
difficulty: "intermediate"
estimatedTime: "15 min read"
prerequisites: ["Basic JavaScript", "API concepts"]
---

# LLM Integration Patterns

Large Language Models (LLMs) are revolutionizing how we build applications. This guide covers production-ready patterns for integrating LLMs into your applications.

## Getting Started with OpenAI

The most straightforward way to add AI capabilities to your application is through the OpenAI API. Here's a complete example that demonstrates proper error handling:

```javascript
// OpenAI API Integration Pattern
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

async function generateResponse(prompt, apiKey) {
  try {
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: prompt }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
}
```

## Advanced Prompt Engineering

Effective prompts are the key to consistent AI performance. Here's a pattern for creating robust, reusable prompts:

```javascript
class PromptTemplate {
  constructor(system, examples = []) {
    this.system = system;
    this.examples = examples;
  }

  build(userInput, context = {}) {
    const messages = [
      { role: "system", content: this.system }
    ];

    // Add few-shot examples
    this.examples.forEach(example => {
      messages.push(
        { role: "user", content: example.input },
        { role: "assistant", content: example.output }
      );
    });

    // Add current request with context
    const enhancedInput = context.additionalContext 
      ? `Context: ${context.additionalContext}\n\nRequest: ${userInput}`
      : userInput;

    messages.push({ role: "user", content: enhancedInput });
    return messages;
  }
}
```

## Error Handling and Retries

Production AI applications need robust error handling. Here's a retry mechanism with exponential backoff:

```javascript
class AIClient {
  constructor(apiKey, options = {}) {
    this.apiKey = apiKey;
    this.maxRetries = options.maxRetries || 3;
    this.baseDelay = options.baseDelay || 1000;
  }

  async generateWithRetry(messages, options = {}) {
    let lastError;
    
    for (let attempt = 0; attempt < this.maxRetries; attempt++) {
      try {
        const response = await fetch(OPENAI_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
          },
          body: JSON.stringify({
            messages,
            model: options.model || 'gpt-4',
            ...options
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return await response.json();
      } catch (error) {
        lastError = error;
        
        // Don't retry on certain errors
        if (error.message.includes('400') || error.message.includes('401')) {
          throw error;
        }
        
        // Exponential backoff with jitter
        if (attempt < this.maxRetries - 1) {
          const delay = this.baseDelay * Math.pow(2, attempt);
          const jitter = Math.random() * 1000;
          await new Promise(resolve => 
            setTimeout(resolve, delay + jitter)
          );
        }
      }
    }
    
    throw new Error(`Failed after ${this.maxRetries} attempts: ${lastError.message}`);
  }
}
```

## Best Practices

1. **Always handle errors gracefully**
2. **Implement retry logic for transient failures**
3. **Use prompt templates for consistency**
4. **Monitor API usage and costs**
5. **Cache responses when appropriate**

## Next Steps

- Explore [Vector Databases](./vector-databases) for semantic search
- Learn about [Prompt Engineering](./prompt-engineering) techniques
- Check out [AI-Assisted Debugging](./ai-debugging) workflows
```

## public/content/articles/ai-fundamentals/vector-databases.md

```markdown
---
title: "Working with Vector Databases"
description: "Learn how to integrate vector databases for AI applications, semantic search, and embeddings management."
author: "pub team"
date: "2025-01-15"
category: "ai-fundamentals"
tags: ["ai", "vectors", "embeddings", "pinecone", "databases"]
difficulty: "intermediate"
estimatedTime: "20 min read"
prerequisites: ["Basic JavaScript", "Understanding of embeddings"]
---

# Working with Vector Databases

Vector databases are essential for modern AI applications, especially when working with embeddings and semantic search. This guide covers integration patterns and best practices.

## Why Vector Databases?

Traditional databases excel at exact matches, but AI applications often need semantic similarity. Vector databases solve this by:

- **Storing high-dimensional embeddings** efficiently
- **Finding similar vectors** using approximate nearest neighbor search
- **Scaling to billions of vectors** with sub-second query times
- **Supporting metadata filtering** alongside vector similarity

## Getting Started with Pinecone

Pinecone is a popular managed vector database. Here's how to integrate it:

```javascript
// Vector Database Connection
import { PineconeClient } from '@pinecone-database/pinecone';

const pinecone = new PineconeClient();
await pinecone.init({
  environment: process.env.PINECONE_ENV,
  apiKey: process.env.PINECONE_API_KEY,
});

const index = pinecone.Index('your-index-name');
```

## Generating Embeddings

Before storing vectors, you need to generate embeddings from your text:

```javascript
async function generateEmbedding(text, apiKey) {
  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'text-embedding-ada-002',
      input: text
    })
  });

  const data = await response.json();
  return data.data[0].embedding;
}
```

## Inserting Vectors with Metadata

Store embeddings with rich metadata for better search results:

```javascript
async function insertDocuments(documents, apiKey) {
  const vectors = [];
  
  for (const doc of documents) {
    const embedding = await generateEmbedding(doc.content, apiKey);
    
    vectors.push({
      id: doc.id,
      values: embedding,
      metadata: {
        title: doc.title,
        content: doc.content,
        category: doc.category,
        author: doc.author,
        timestamp: new Date().toISOString(),
        url: doc.url
      }
    });
  }

  // Batch insert for better performance
  const batchSize = 100;
  for (let i = 0; i < vectors.length; i += batchSize) {
    const batch = vectors.slice(i, i + batchSize);
    await index.upsert({ vectors: batch });
  }
}
```

## Semantic Search Implementation

Perform semantic search with metadata filtering:

```javascript
async function semanticSearch(query, apiKey, options = {}) {
  // Generate embedding for the search query
  const queryEmbedding = await generateEmbedding(query, apiKey);
  
  // Search with optional metadata filters
  const searchRequest = {
    vector: queryEmbedding,
    topK: options.limit || 10,
    includeMetadata: true,
    includeValues: false
  };
  
  // Add metadata filters if provided
  if (options.category) {
    searchRequest.filter = {
      category: { $eq: options.category }
    };
  }
  
  const results = await index.query(searchRequest);
  
  // Format results with scores
  return results.matches.map(match => ({
    id: match.id,
    score: match.score,
    title: match.metadata.title,
    content: match.metadata.content,
    category: match.metadata.category,
    url: match.metadata.url
  }));
}
```

## Hybrid Search Pattern

Combine semantic search with traditional keyword search:

```javascript
class HybridSearchEngine {
  constructor(vectorIndex, textIndex, apiKey) {
    this.vectorIndex = vectorIndex;
    this.textIndex = textIndex; // e.g., Elasticsearch
    this.apiKey = apiKey;
  }

  async search(query, options = {}) {
    // Parallel execution of both search types
    const [semanticResults, keywordResults] = await Promise.all([
      this.semanticSearch(query, options),
      this.keywordSearch(query, options)
    ]);

    // Combine and rank results
    return this.combineResults(semanticResults, keywordResults, options);
  }

  combineResults(semantic, keyword, options) {
    const combined = new Map();
    const weights = {
      semantic: options.semanticWeight || 0.7,
      keyword: options.keywordWeight || 0.3
    };

    // Add semantic results
    semantic.forEach((result, index) => {
      const score = (1 - index / semantic.length) * weights.semantic;
      combined.set(result.id, { ...result, combinedScore: score });
    });

    // Add keyword results
    keyword.forEach((result, index) => {
      const score = (1 - index / keyword.length) * weights.keyword;
      if (combined.has(result.id)) {
        combined.get(result.id).combinedScore += score;
      } else {
        combined.set(result.id, { ...result, combinedScore: score });
      }
    });

    // Sort by combined score
    return Array.from(combined.values())
      .sort((a, b) => b.combinedScore - a.combinedScore)
      .slice(0, options.limit || 10);
  }
}
```

## Performance Optimization

Optimize your vector database operations:

```javascript
class VectorDBOptimizer {
  constructor(index) {
    this.index = index;
    this.cache = new Map();
    this.batchSize = 100;
  }

  // Cache frequently accessed embeddings
  async getCachedEmbedding(text, apiKey) {
    const cacheKey = this.hashText(text);
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    const embedding = await generateEmbedding(text, apiKey);
    this.cache.set(cacheKey, embedding);
    
    // Limit cache size
    if (this.cache.size > 1000) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    
    return embedding;
  }

  // Batch operations for better throughput
  async batchUpsert(vectors) {
    const batches = [];
    for (let i = 0; i < vectors.length; i += this.batchSize) {
      batches.push(vectors.slice(i, i + this.batchSize));
    }

    const promises = batches.map(batch => 
      this.index.upsert({ vectors: batch })
    );

    return Promise.all(promises);
  }

  hashText(text) {
    // Simple hash function for caching
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString();
  }
}
```

## Best Practices

1. **Use appropriate embedding models** for your use case
2. **Implement proper error handling** and retries
3. **Optimize batch operations** for better performance
4. **Cache embeddings** when possible
5. **Monitor costs** and usage patterns
6. **Use metadata filtering** to improve relevance
7. **Implement hybrid search** for better results

## Common Use Cases

- **Semantic search** in documentation
- **Recommendation systems** based on content similarity  
- **Duplicate detection** and content clustering
- **Question-answering systems** with context retrieval
- **Content moderation** using similarity detection

## Next Steps

- Learn about [Prompt Engineering](./prompt-engineering) for better queries
- Explore [AI-Assisted Debugging](./ai-debugging) techniques
- Check out [LLM Integration](./llm-integration) patterns
```

## public/content/articles/platforms/cross-platform.md

```markdown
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
// package.json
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
```
            ...options
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return await response.json();
      } catch (error) {
        lastError = error;
        
        // Don't retry on certain errors
        if (error.message.includes('400') || error.message.includes('401')) {
          throw error;
        }
        
        // Exponential backoff with jitter
        if (attempt < this.maxRetries - 1) {
          const delay = this.baseDelay * Math.pow(2, attempt);
          const jitter = Math.random() * 1000;
          await new Promise(resolve => 
            setTimeout(resolve, delay + jitter)
          );
        }
      }
    }
    
    throw new Error(`Failed after ${this.maxRetries} attempts: ${lastError.message}`);
  }
}
```

## Best Practices

1. **Always handle errors gracefully**
2. **Implement retry logic for transient failures**
3. **Use prompt templates for consistency**
4. **Monitor API usage and costs**
5. **Cache responses when appropriate**

## Next Steps

- Explore [Vector Databases](./vector-databases) for semantic search
- Learn about [Prompt Engineering](./prompt-engineering) techniques
- Check out [AI-Assisted Debugging](./ai-debugging) workflows
```

## public/content/articles/ai-fundamentals/vector-databases.md

```markdown
---
title: "Working with Vector Databases"
description: "Learn how to integrate vector databases for AI applications, semantic search, and embeddings management."
author: "pub team"
date: "2025-01-15"
category: "ai-fundamentals"
tags: ["ai", "vectors", "embeddings", "pinecone", "databases"]
difficulty: "intermediate"
estimatedTime: "20 min read"
prerequisites: ["Basic JavaScript", "Understanding of embeddings"]
---

# Working with Vector Databases

Vector databases are essential for modern AI applications, especially when working with embeddings and semantic search. This guide covers integration patterns and best practices.

## Why Vector Databases?

Traditional databases excel at exact matches, but AI applications often need semantic similarity. Vector databases solve this by:

- **Storing high-dimensional embeddings** efficiently
- **Finding similar vectors**