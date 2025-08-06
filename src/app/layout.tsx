// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'pub - AI Development Documentation',
    description: 'The definitive resource for AI-powered development. Interactive documentation, working code examples, and cutting-edge techniques for the modern developer.',
    keywords: 'AI, development, documentation, coding, machine learning, LLM',
    authors: [{ name: 'pub team' }],
    openGraph: {
        title: 'pub - AI Development Documentation',
        description: 'Interactive AI development documentation with working code examples',
        type: 'website',
    },
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <head>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
            <link
                href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap"
                rel="stylesheet"
            />
        </head>
        <body>{children}</body>
        </html>
    );
}