import { siteUrl } from '@/lib/site-url';
import type { Metadata, Viewport } from 'next';
import { Inter, Barlow_Semi_Condensed } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import { site } from '@/lib/content';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
// Titulares en una tipografía semicondensada, sobria y corporativa.
const heading = Barlow_Semi_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading-family',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'GALEON | Consultora de inteligencia artificial',
    template: '%s | GALEON',
  },
  description: site.description,
  openGraph: {
    title: 'GALEON | Consultora de inteligencia artificial',
    description: site.description,
    type: 'website',
    locale: 'es_ES',
    images: ['/img/original/galeon-logo.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${heading.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Saltar al contenido
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
