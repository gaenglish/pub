# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is "pub" - an AI-powered development documentation website built with Next.js 15. It's a modern, interactive documentation site that loads and displays markdown articles with sophisticated navigation and theme support.

## Development Commands

- **Start development server**: `npm run dev` (uses Turbopack for faster builds)
- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint`

Note: There are no specific test commands defined in package.json. When adding tests, check existing setup or ask the user for preferred testing approach.

## Architecture & Key Components

### Core Application Structure

- **App Router**: Uses Next.js 15 App Router (`src/app/`)
- **Main Component**: `PubWebsite.tsx` - Contains entire application logic including navigation, theming, article loading
- **Article System**: Dynamic markdown loading from `public/content/articles/` with frontmatter parsing
- **Navigation**: Hierarchical structure defined in `lib/navigation.ts`

### Key Files

- `src/components/PubWebsite.tsx` - Main application component with state management, theming, responsive design
- `src/components/ArticleRenderer.tsx` - Markdown article rendering with syntax highlighting
- `src/components/CodeBlock.tsx` - Interactive code blocks with copy functionality
- `src/lib/articleLoader.ts` - Article loading utilities with caching and error handling
- `src/lib/navigation.ts` - Site navigation structure and hierarchy
- `src/app/layout.tsx` - Root layout with SEO metadata and font loading

### Content Management

- Articles stored as `.md` files in `public/content/articles/`
- Organized in categories: `ai-fundamentals/`, `platforms/`, `community/`
- Uses `gray-matter` for frontmatter parsing
- Article loading is async with caching via `Map` in `articleLoader.ts`
- Navigation structure in `lib/navigation.ts` maps section IDs to article files

### State Management Pattern

- Uses React hooks (`useState`, `useEffect`) for local state
- No external state management library
- Key state: `darkMode`, `activeSection`, `sidebarOpen`, `currentArticle`, `loading`
- Theme switching between light/dark modes with comprehensive color schemes

### Responsive Design

- Mobile-first approach with breakpoints at 768px and 1024px
- Collapsible sidebar on tablet/mobile using `sidebarOpen` state
- Responsive grid layouts and typography scaling

### Styling Approach

- Inline styles with theme objects (no CSS modules or styled-components)
- Comprehensive theme system supporting light/dark modes
- Uses system fonts with JetBrains Mono for code/branding

## Development Guidelines

### Adding New Articles

1. Create `.md` file in appropriate `public/content/articles/` subdirectory
2. Add frontmatter with `title`, `description`, `author`, `date`, etc.
3. Add entry to `navigation.ts` with matching `id` and `file` path
4. Test loading via navigation

### Component Development

- Follow existing inline styling patterns with `currentTheme` object
- Ensure responsive design (check `isMobile`, `isTablet` states)
- Support both light and dark themes
- Use TypeScript interfaces for props

### Dependencies

- Core: `next`, `react`, `react-dom`
- UI: `lucide-react` for icons
- Content: `react-markdown`, `remark-gfm`, `gray-matter`
- Uses TypeScript and ESLint for code quality

## Deployment

- Configured for both Vercel (`vercel.json`) and Netlify (`netlify.toml`)
- Docker support via `docker-compose.yml`
- Production build outputs to standard Next.js dist

## Testing Guidelines

According to `.junie/guidelines.md`, the project is set up for Jest and React Testing Library, though no test scripts are currently in package.json. When adding tests:

- Use `*.test.tsx` or `*.test.ts` naming convention
- Place tests next to components or in `__tests__/` directory
- Mock dependencies as shown in the example patterns
