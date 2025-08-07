# pub - AI Development Documentation

A beautiful, interactive documentation website for AI-powered development built with Next.js.

![pub Screenshot](https://via.placeholder.com/800x400?text=pub+Documentation+Website)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Create new Next.js project
npx create-next-app@latest pub-website --typescript --eslint
cd pub-website

# Install dependencies
npm install lucide-react react-markdown remark-gfm gray-matter react-syntax-highlighter
```

### 2. Copy the Files

Copy all the provided files into your project:

```
pub-website/
├── app/
│   ├── page.tsx              # Main page component
│   ├── layout.tsx            # Root layout with SEO
│   └── globals.css           # Global styles
├── components/
│   ├── PubWebsite.tsx        # Main website component
│   ├── ArticleRenderer.tsx   # Markdown article renderer
│   └── CodeBlock.tsx         # Interactive code blocks
├── lib/
│   ├── navigation.ts         # Site navigation structure
│   └── articleLoader.ts      # Article loading utilities
├── public/
│   └── content/
│       └── articles/         # Your markdown articles
│           ├── ai-fundamentals/
│           │   ├── llm-integration.md
│           │   ├── vector-databases.md
│           │   └── prompt-engineering.md
│           └── platforms/
│               └── cross-platform.md
└── package.json
```

### 3. Create Article Directory Structure

```bash
mkdir -p public/content/articles/ai-fundamentals
mkdir -p public/content/articles/platforms
mkdir -p public/content/articles/community
```

### 4. Add Sample Articles

Create the sample markdown files provided in the previous artifact.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your documentation site!

## 📝 Adding New Articles

### 1. Create Markdown File

Create a new `.md` file in the appropriate category folder:

````markdown
---
title: 'Your Article Title'
description: 'Brief description for SEO'
author: 'Your Name'
date: '2025-01-15'
category: 'ai-fundamentals'
tags: ['ai', 'tutorial', 'beginner']
difficulty: 'beginner'
estimatedTime: '10 min read'
---

# Your Article Title

Your content here...

## Code Example

```javascript
console.log('Hello, pub!');
```
````

````

### 2. Update Navigation

Add your article to `lib/navigation.ts`:

```typescript
{
  id: 'your-article',
  label: 'Your Article Title',
  file: 'category/your-article.md'
}
````

### 3. Test Your Article

Navigate to your article in the browser to ensure it loads correctly.

## 🎨 Customization

### Theme Colors

Update colors in `components/PubWebsite.tsx`:

```typescript
const theme = {
  dark: {
    accent: '#00d4ff', // Your brand color
    bg: '#0a0a0a', // Background
    text: '#ffffff', // Text
    // ... other colors
  },
};
```

### Navigation Structure

Modify `lib/navigation.ts` to match your content structure:

```typescript
export const navigation = [
  { id: 'home', label: 'Home', icon: Book },
  {
    id: 'your-category',
    label: 'Your Category',
    icon: YourIcon,
    children: [{ id: 'article-1', label: 'Article 1', file: 'category/article-1.md' }],
  },
];
```

### SEO and Metadata

Update `app/layout.tsx` for your site:

```typescript
export const metadata: Metadata = {
  title: 'Your Site - AI Documentation',
  description: 'Your site description',
  // ... other metadata
};
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Netlify

```bash
# Build the site
npm run build

# Deploy the `out` folder to Netlify
```

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

## 📁 Project Structure

```
pub-website/
├── app/                     # Next.js 13+ app directory
│   ├── page.tsx            # Homepage
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global styles
├── components/             # React components
│   ├── PubWebsite.tsx     # Main application
│   ├── ArticleRenderer.tsx # Markdown renderer
│   └── CodeBlock.tsx      # Code block component
├── lib/                   # Utilities and configuration
│   ├── navigation.ts      # Site navigation
│   └── articleLoader.ts   # Article loading logic
├── public/               # Static assets
│   └── content/
│       └── articles/     # Markdown articles
└── package.json
```

## 🛠️ Development

### Adding Features

1. **Search functionality** - Implement full-text search across articles
2. **Code playground** - Add live code execution
3. **Comments system** - Integrate with GitHub Discussions
4. **Analytics** - Add Google Analytics or similar
5. **RSS feed** - Generate RSS for article updates

### Code Quality

```bash
# Linting
npm run lint

# Type checking
npx tsc --noEmit

# Testing (if you add tests)
npm test
```

## 🔧 Advanced Configuration

### Custom Markdown Processing

The project includes:

- **Syntax highlighting** for code blocks with support for 25+ programming languages
- **Interactive code blocks** with copy functionality

You can extend `components/ArticleRenderer.tsx` to add:

- **Math equations** with KaTeX
- **Diagrams** with Mermaid
- **Interactive components** embedded in markdown

### Performance Optimization

- **Image optimization** with Next.js Image component
- **Font optimization** with Next.js Font
- **Bundle analysis** with @next/bundle-analyzer
- **Caching strategies** for articles

### API Integration

Add API routes for:

- **Article search** (`app/api/search/route.ts`)
- **Article views** (`app/api/articles/[id]/views/route.ts`)
- **Comments** (`app/api/articles/[id]/comments/route.ts`)

## 🎯 Production Checklist

- [ ] Update all placeholder content
- [ ] Add your actual articles
- [ ] Configure domain and SSL
- [ ] Set up analytics
- [ ] Test on multiple devices/browsers
- [ ] Optimize images and assets
- [ ] Set up monitoring
- [ ] Configure backups
- [x] Implement syntax highlighting for code blocks

## 📚 Resources

- **Next.js Documentation**: https://nextjs.org/docs
- **React Markdown**: https://github.com/remarkjs/react-markdown
- **Lucide Icons**: https://lucide.dev/
- **Gray Matter**: https://github.com/jonschlinkert/gray-matter
- **React Syntax Highlighter**: https://github.com/react-syntax-highlighter/react-syntax-highlighter

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your improvements
4. Submit a pull request

## 📄 License

MIT License - feel free to use this for your own documentation sites!

---

Built with ❤️ using Next.js, React, and modern web technologies.
