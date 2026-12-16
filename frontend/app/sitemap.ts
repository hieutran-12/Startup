import { siteURL } from '@/app/environment';
import type { MetadataRoute } from 'next';
import { products } from '@/app/products';
const paths = ['/', ...products.filter((p) => p.path !== '/').map((p) => p.path), '/templates', '/pricing', '/weddingGuide', '/guide', '/contact', '/terms', '/privacy'];
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((p) => ({ url: `${siteURL}${p === '/' ? '' : p}`, lastModified, changeFrequency: p === '/' ? 'weekly' : 'monthly', priority: p === '/' ? 1 : products.some((product) => product.path === p) || p === '/templates' ? 0.8 : 0.5 }));
}