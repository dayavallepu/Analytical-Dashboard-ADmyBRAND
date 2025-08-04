import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { Navigation } from '@/components/dashboard/navigation';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ADmyBRAND Insights - Analytics Dashboard',
  description: 'AI-powered analytics dashboard for digital marketing agencies. Track revenue, users, conversions, and growth with beautiful visualizations.',
  keywords: 'analytics, dashboard, marketing, digital agency, insights, data visualization',
  authors: [{ name: 'ADmyBRAND Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background">
            <Navigation />
            
            {/* Main Content */}
            <div className="lg:pl-72">
              <main className="p-4 lg:p-8">
                {children}
              </main>
            </div>
          </div>
          
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}