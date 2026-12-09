import type { Metadata } from 'next';
import BuildVsBuyModeler from '@/components/BuildVsBuyModeler';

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
};

export default function BuildVsBuyPage() {
  return <BuildVsBuyModeler />;
}
