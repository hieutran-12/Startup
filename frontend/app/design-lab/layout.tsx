import { Baloo_2, Bricolage_Grotesque, Fraunces, Great_Vibes, Mali, Prata, Yeseva_One } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
const poster = Bricolage_Grotesque({ subsets: ['latin', 'vietnamese'], axes: ['wdth', 'opsz'], variable: '--fPoster' });
const serif = Fraunces({ subsets: ['latin', 'vietnamese'], style: ['normal', 'italic'], axes: ['SOFT', 'opsz'], variable: '--fSerif' });
const hand = Mali({ subsets: ['latin', 'vietnamese'], weight: ['400', '600', '700'], variable: '--fHand' });
const script = Great_Vibes({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--fScript' });
const round = Baloo_2({ subsets: ['latin', 'vietnamese'], variable: '--fRound' });
const lux = Prata({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--fLux' });
const fantasy = Yeseva_One({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--fFantasy' });
const fonts = [poster, serif, hand, script, round, lux, fantasy].map((f) => f.variable).join(' ');
export const metadata: Metadata = { title: 'Design Lab · Sinh Nhật', robots: { index: false, follow: false } };
// Khu prototype chỉ chạy ở máy phát triển: bản build production trả về 404
export default function DesignLabLayout({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === 'production') notFound();
  return <div className={fonts}>{children}</div>;
}
