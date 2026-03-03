import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SkipToContent } from '@/components/layout/SkipToContent';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Gems United | Premium Shopify Store', template: '%s | Gems United' },
  description: 'Discover premium products at Gems United. Curated collections for the modern lifestyle.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <SkipToContent />
        <AnalyticsProvider />
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
