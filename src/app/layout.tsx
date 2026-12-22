import type { Metadata } from 'next';
import './globals.css';

import { DM_Serif_Display, Manrope } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const headingFont = DM_Serif_Display({
  variable: '--font-heading',
  subsets: ['latin'],
  weight: '400',
});

const bodyFont = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'BloodBridge | Every Drop Connects a Life',
    template: '%s | BloodBridge',
  },
  description:
    'BloodBridge connects blood donors with people in need. Find donors, manage blood donation requests, and help save lives.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
