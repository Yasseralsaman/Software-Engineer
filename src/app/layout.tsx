import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { profile, publicFile } from '@/lib/portfolio';
import './globals.css';
import './qualifications.css';

const plex = localFont({
  src: [
    { path: '../fonts/plex-ar-400.woff2', weight: '400' },
    { path: '../fonts/plex-ar-600.woff2', weight: '600' },
    { path: '../fonts/plex-ar-700.woff2', weight: '700' },
  ],
  variable: '--font-plex',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.site + '/'),
  title: { default: 'ياسر السمان | الشبكات وتطوير البرمجيات', template: '%s | ياسر السمان' },
  description:
    'ملف ياسر السمان المهني: مشروع الدبلوم في إدارة الشبكات، وتطبيقات الويب والهاتف، ونماذج من التوثيق التقني.',
  icons: { icon: publicFile('favicon.svg') },
  openGraph: {
    type: 'website',
    locale: 'ar_YE',
    siteName: 'ياسر السمان',
    images: [{ url: `${profile.site}/media/yasser.webp`, width: 1000, height: 1000, alt: profile.name }],
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plex.variable}>
      <body>{children}</body>
    </html>
  );
}
