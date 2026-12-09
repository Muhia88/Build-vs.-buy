import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'Build vs. Buy vs. Infinira TCO Modeler | Infinira — The Infinite Era',
  description:
    'Model 12–36 month Total Cost of Ownership, hiring lag, SaaS per-seat bloat, and launch speed across Building In-House, Rigid SaaS, and Infinira’s 4–8 week unified systems.',
  openGraph: {
    title: 'Build vs. Buy vs. Infinira — Enterprise TCO & Launch Speed Modeler',
    description:
      'Compare 12–36 month TCO, hiring lag, and SaaS per-seat bloat against Infinira’s 4–8 week 70% pre-built unified architecture.',
    type: 'website',
    url: 'https://infinira.org/build-vs-buy',
    siteName: 'Infinira',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Build vs. Buy vs. Infinira — Enterprise TCO & Launch Speed Modeler',
    description:
      'Compare 12–36 month TCO, hiring lag, and SaaS per-seat bloat against Infinira’s 4–8 week 70% pre-built unified architecture.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#060913] text-slate-50 selection:bg-cyan-500/30 selection:text-cyan-100" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
