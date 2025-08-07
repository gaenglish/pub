# Development Guidelines for Pub Project

This document provides essential information for developers working on the Pub project, a Next.js application for displaying articles and documentation.

## Build and Configuration Instructions

### Prerequisites

- Node.js (v18 or later recommended)
- npm (v9 or later recommended)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

To run the development server with hot-reload:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Building for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

### Deployment

The project is configured for deployment on both Vercel and Netlify:

- Vercel: Configuration is in `vercel.json`
- Netlify: Configuration is in `netlify.toml`

## Testing Information

### Testing Setup

The project uses Jest and React Testing Library for testing. The configuration is in:

- `jest.config.js` - Main Jest configuration
- `jest.setup.js` - Setup file that imports testing utilities

### Running Tests

To run all tests:

```bash
npm test
```

To run tests in watch mode (useful during development):

```bash
npm run test:watch
```

### Adding New Tests

1. Create test files with the naming convention `*.test.tsx` or `*.test.ts`
2. Place them either:
   - Next to the component they test
   - In the `__tests__` directory

### Test Example

Here's a simple test for a component:

```tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../src/app/page';

// Mock dependencies as needed
jest.mock('../src/components/PubWebsite', () => {
  return function MockPubWebsite() {
    return <div data-testid="pub-website">PubWebsite Component</div>;
  };
});

describe('Home Component', () => {
  it('renders the PubWebsite component', () => {
    render(<Home />);
    const pubWebsiteElement = screen.getByTestId('pub-website');
    expect(pubWebsiteElement).toBeInTheDocument();
    expect(pubWebsiteElement.textContent).toBe('PubWebsite Component');
  });
});
```

## Project Structure

```
pub/
├── public/            # Static assets and content
│   └── content/       # Markdown articles
├── src/
│   ├── app/           # Next.js app directory (pages)
│   ├── components/    # React components
│   └── lib/           # Utility functions
├── .junie/            # Development guidelines
├── __tests__/         # Test files
└── package.json       # Project dependencies and scripts
```

### Key Components

- `PubWebsite.tsx` - Main application component
- `ArticleRenderer.tsx` - Renders markdown articles
- `CodeBlock.tsx` - Syntax highlighting for code blocks

### Content Management

Articles are stored as Markdown files in the `public/content/articles/` directory. The `articleLoader.ts` utility loads and parses these files using the `gray-matter` library to extract frontmatter metadata.

## Code Style and Development Guidelines

### TypeScript

- Use TypeScript for all new files
- Define proper interfaces for component props
- Use React.FC<Props> for functional components

### Component Structure

- Use functional components with hooks
- Keep components focused on a single responsibility
- Extract reusable UI elements into separate components

### State Management

The application uses React's built-in state management with hooks:

- `useState` for local component state
- `useEffect` for side effects like loading articles

### Styling

The project uses inline styles with theme objects. When adding new styles:

- Follow the existing pattern of using the `currentTheme` object
- Support both light and dark modes
- Use responsive design patterns for different screen sizes

### Performance Considerations

- Minimize unnecessary re-renders
- Use React.memo for components that render often but rarely change
- Optimize images and assets for web delivery
