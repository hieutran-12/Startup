import type { CreditPack } from '@/app/account/packs';
import { siteURL } from '@/app/_lib/environment';
import type { Metadata } from 'next';
export const shareImage = '/media/heroRoseEnd.jpg';
export const templateCount = 450;
export const contactEmail = 'admin@ketduyen.me';
export const contactPhone = '0375161356';
export const phoneText = '0375 161 356';
export function pageMeta(path: string, title: string, description: string, image = shareImage): Metadata {
  return { title, description, alternates: { canonical: path }, openGraph: { type: 'website', siteName: 'Vows', locale: 'vi_VN', url: path, title: `${title} · Vows`, description, images: [{ url: image, alt: title }] }, twitter: { card: 'summary_large_image', title: `${title} · Vows`, description, images: [image] } };
}
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
const organization = { '@type': 'Organization', '@id': `${siteURL}/#organization`, name: 'Vows', url: siteURL, logo: `${siteURL}/apple-icon`, email: contactEmail, contactPoint: { '@type': 'ContactPoint', email: contactEmail, telephone: `+84${contactPhone.slice(1)}`, contactType: 'customer support', availableLanguage: 'Vietnamese' } };
export const homeGraph = (packs: CreditPack[]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    { '@type': 'WebSite', '@id': `${siteURL}/#website`, url: siteURL, name: 'Vows', inLanguage: 'vi-VN', publisher: { '@id': `${siteURL}/#organization` } },
    { '@type': 'WebApplication', name: 'Vows · Thiệp Cưới Online', url: siteURL, applicationCategory: 'LifestyleApplication', operatingSystem: 'Web', inLanguage: 'vi-VN', description: `Tạo Thiệp Cưới Online, Thiệp Mời Sinh Nhật & Thiệp Chúc Mừng Với Hơn ${templateCount} Mẫu, Gửi Bằng 1 Đường Link`, publisher: { '@id': `${siteURL}/#organization` }, offers: { '@type': 'AggregateOffer', priceCurrency: 'VND', lowPrice: Math.min(...packs.map((p) => p.amount)), highPrice: Math.max(...packs.map((p) => p.amount)), offerCount: packs.length } },
  ],
});
export function articleGraph(path: string, headline: string, description: string) {
  return { '@context': 'https://schema.org', '@type': 'Article', headline, description, inLanguage: 'vi-VN', mainEntityOfPage: `${siteURL}${path}`, image: `${siteURL}${shareImage}`, author: organization, publisher: organization, datePublished: '2026-12-01', dateModified: '2026-12-16' };
}