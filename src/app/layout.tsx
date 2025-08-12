// app/layout.tsx
import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'pub - AI Development Documentation',
  description:
    'The definitive resource for AI-powered development. Interactive documentation, working code examples, and cutting-edge techniques for the modern developer.',
  keywords: 'AI, development, documentation, coding, machine learning, LLM',
  authors: [{ name: 'pub team' }],
  openGraph: {
    title: 'pub - AI Development Documentation',
    description: 'Interactive AI development documentation with working code examples',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className={jetbrainsMono.className}>{children}</body>
    </html>
  );
}
