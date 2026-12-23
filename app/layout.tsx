import type { Metadata, Viewport } from 'next';
import { Geist, Jacquard_24, Rozha_One } from 'next/font/google';
import { themeScript } from '../components/ThemeToggle';
import './globals.css';

const geist = Geist({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-geist' });
const rozha = Rozha_One({ subsets: ['latin'], weight: '400', variable: '--font-rozha' });
const jacquard = Jacquard_24({ subsets: ['latin'], weight: '400', variable: '--font-jacquard' });

const description = 'Rajesh Soni, AI engineer. I build AI-enabled web and mobile apps with TypeScript, React and React Native.';

export const metadata: Metadata = {
  title: 'Rajesh Soni, AI Engineer',
  description,
  // no background behind the mark (Dec 23 "can we use the favicon wihtout background");
  // the SVG switches to the ivory mark on dark tabs, the PNG is for browsers without SVG icons.
  // The home-screen icon keeps its white fill, since iPhones put black behind transparent icons.
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/logos/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/logos/favicon-180.png',
  },
  openGraph: { title: 'Rajesh Soni, AI Engineer', description, type: 'website' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#121A28' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${geist.variable} ${rozha.variable} ${jacquard.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
