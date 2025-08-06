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