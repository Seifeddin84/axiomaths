import './globals.css';
import './themes.css';
import { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import LayoutShell from '@/components/LayoutShell';
import { ExerciseBasketProvider } from '@/context/ExerciseBasketContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { getNavTree } from '@/lib/navTree';
import { THEME_BOOT_SCRIPT, DEFAULT_THEME, DEFAULT_THEME_FONTS } from '@/lib/siteThemes';

export const metadata = {
  title: 'Axiomaths - Exercices de mathématiques',
  description: 'Collection complète d\'exercices de mathématiques pour le collège et le lycée tunisien',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const navTree = getNavTree();
  return (
    <html lang="fr" data-ax-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        {/* Applies a test theme (see src/lib/siteThemes.ts) before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Roboto:wght@400;500;700;900&family=Open+Sans:wght@400;600;700;800&family=Lato:wght@400;700;900&family=Montserrat:wght@400;600;700;900&family=Poppins:wght@400;600;700;900&family=Playfair+Display:wght@400;700;900&family=Lora:wght@400;600;700&family=JetBrains+Mono:wght@400;500;700&family=Tajawal:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        {/* fonts of the default theme, if it needs any beyond Roboto/Lora (the boot script reuses this link) */}
        {DEFAULT_THEME_FONTS && <link href={DEFAULT_THEME_FONTS} rel="stylesheet" data-ax-fonts={DEFAULT_THEME_FONTS} />}
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
        <ThemeProvider>
          <ExerciseBasketProvider>
            <div className="min-h-screen bg-white dark:bg-gray-950">
              <Navbar />
              <LayoutShell navTree={navTree}>
                {children}
              </LayoutShell>
            </div>
          </ExerciseBasketProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}