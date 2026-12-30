import { EditionScripts } from '@/edition/scripts';
import type { Metadata } from 'next';
import { fontVariables } from '@/lib/fonts';
import { siteUrl } from '@/lib/site';
import { ENTITY_DESCRIPTION } from '@/lib/meta';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: 'kreeves online', template: '%s' },
  description: 'all kreeves links - peep the art, fool (⁠˘⁠︶⁠˘⁠⁠)⁠.⁠｡⁠*⁠♡',
  openGraph: {
    siteName: 'kreeves online',
    title: 'kreeves online',
    description: 'all kreeves links - peep the art, fool (⁠˘⁠︶⁠˘⁠⁠)⁠.⁠｡⁠*⁠♡',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'kreeves online',
    description: 'all kreeves links - peep the art, fool (⁠˘⁠︶⁠˘⁠⁠)⁠.⁠｡⁠*⁠♡',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}<EditionScripts /></body>
    </html>
  );
}
