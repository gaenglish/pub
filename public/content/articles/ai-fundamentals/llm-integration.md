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