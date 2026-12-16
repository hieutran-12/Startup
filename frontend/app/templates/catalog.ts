import type { ProductKey } from '@/app/products';
import list from './catalog.json';
export type TemplateInfo = { key: string; product: ProductKey; name: string; category: string; description: string; tags: string[]; featured?: boolean };
export const categoryLabels: Record<string, string> = { romantic: 'Lãng Mạn', traditional: 'Truyền Thống', nature: 'Thiên Nhiên', elegant: 'Thanh Lịch', cute: 'Dễ Thương', modern: 'Hiện Đại' };
const templateCatalog: TemplateInfo[] = [...(list as TemplateInfo[])].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
export const templateByKey = new Map(templateCatalog.map((t) => [t.key, t]));
export const templatesOf = (product: ProductKey) => templateCatalog.filter((t) => t.product === product);
export const withFeatured = (entries: TemplateInfo[], keys: string[]) => {
  const rank = new Map(keys.map((key, i) => [key, i]));
  return entries.map((entry) => ({ ...entry, featured: rank.has(entry.key) })).sort((a, b) => (rank.get(a.key) ?? 1e9) - (rank.get(b.key) ?? 1e9));
};
export const previewPath = (key: string) => `/templates/previews/${key}.webp`;
export const demoPath = (key: string) => `/templateDemo/${key}`;