# Dynamic Routes Implementation for Articles

This document describes the implementation of dynamic routes for articles in the Pub project.

## Overview

The Pub project now uses Next.js dynamic routes to provide proper URL-based navigation for articles. This implementation allows:

- Each article to have its own URL path (`/articles/[slug]`)
- Direct linking to specific articles
- Better SEO and sharing capabilities
- Improved user experience with proper browser history

## Implementation Details

### 1. Dynamic Route Structure

Created a dynamic route structure in the Next.js app directory:

```
src/app/articles/[slug]/page.tsx
```

This file handles rendering articles based on the slug parameter in the URL.

### 2. Article Loading Logic

Updated the article loading logic in `articleLoader.ts` to work with both slug format and section ID format:

- Enhanced the `loadArticle` function to handle slug-formatted IDs
- Added logic to convert between slug format and section ID format
- Maintained backward compatibility with the existing section ID approach

### 3. Navigation Links

Updated the navigation in `PubWebsite.tsx` to use Next.js Link components:

- Logo now uses `<Link href="/">` instead of a div with onClick
- Home navigation now uses `<Link href="/">`
- Section links now use `<Link href="/articles/[section-id]">` instead of buttons
- Article links now use `<Link href="/articles/[slug]">`
- Maintained the existing state management for active section highlighting
- All navigation elements now update the URL when clicked

### 4. PubWebsite Component Integration

Modified the PubWebsite component to work with dynamic routes:

- Added support for `initialSection` and `initialArticle` props
- Updated the article page component to use PubWebsite with these props
- Ensured header and navigation are properly displayed on article pages

## How It Works

1. When a user navigates to `/articles/[slug]`:
   - The dynamic route component extracts the slug from the URL
   - The article loader converts the slug to a format that can find the article
   - The article is loaded and displayed using the ArticleRenderer component

2. When a user clicks on a navigation link:
   - They are directed to the appropriate URL
   - The page component for that route handles loading the article
   - The UI state is updated to highlight the active section

## Benefits

- **Improved SEO**: Search engines can now index individual articles
- **Shareable URLs**: Users can share direct links to specific articles
- **Browser History**: Users can use the browser's back/forward buttons to navigate
- **Bookmarking**: Users can bookmark specific articles

## Future Improvements

- Add proper meta tags for SEO optimization
- Implement server-side rendering for articles
- Add a sitemap for better search engine indexing
- Implement proper 404 handling for non-existent articles
