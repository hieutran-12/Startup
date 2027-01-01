import type { ProductKey } from '@/app/_lib/products';
import list from './catalog.json';
export type TemplateInfo = { key: string; product: ProductKey; name: string; category: string; description: string; tags: string[]; featured?: boolean; hot?: boolean };
export const categoryLabels: Record<string, string> = { romantic: 'Lãng Mạn', traditional: 'Truyền Thống', nature: 'Thiên Nhiên', elegant: 'Thanh Lịch', cute: 'Dễ Thương', modern: 'Hiện Đại' };
const templateCatalog: TemplateInfo[] = [...(list as TemplateInfo[])].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
export const templateByKey = new Map(templateCatalog.map((t) => [t.key, t]));
export const templatesOf = (product: ProductKey) => templateCatalog.filter((t) => t.product === product);
export type TemplateOrder = { keys: string[]; hot: string[]; hidden: string[] };
export const emptyOrder: TemplateOrder = { keys: [], hot: [], hidden: [] };
export const toOrder = (DTO: Partial<TemplateOrder>): TemplateOrder => ({ ...emptyOrder, ...DTO });
export const withFeatured = (entries: TemplateInfo[], { keys, hot, hidden }: TemplateOrder) => {
  const rank = new Map([...new Set([...keys, ...hot])].map((key, i) => [key, i]));
  const picked = new Set(keys);
  const used = new Set(hot);
  const gone = new Set(hidden);
  return entries
    .filter((entry) => !gone.has(entry.key))
    .map((entry) => ({ ...entry, featured: picked.has(entry.key), hot: used.has(entry.key) }))
    .sort((a, b) => (rank.get(a.key) ?? 1e9) - (rank.get(b.key) ?? 1e9));
};
const lookTags: Record<string, string[]> = { romantic: ['Lãng mạn', 'Ngọt ngào', 'Nồng nàn'], traditional: ['Truyền thống', 'Chữ Hỷ', 'Rồng phượng'], nature: ['Thiên nhiên', 'Hoa', 'Vườn'], elegant: ['Thanh lịch', 'Sang trọng', 'Trang nhã'], cute: ['Dễ thương', 'Vui nhộn'], modern: ['Hiện đại', 'Tối giản'] };
export const parseTypes = (value: string | null | undefined) => (value ?? '').split(',').filter((key) => key in categoryLabels);
export const looksIn = (entry: TemplateInfo) => Object.keys(categoryLabels).filter((key) => entry.category === key || entry.tags.some((tag) => lookTags[key].includes(tag)));
export const labelsOf = (entry: TemplateInfo) => [...new Set([...looksIn(entry).map((key) => categoryLabels[key]), ...entry.tags])];
export const looksOf = (entries: TemplateInfo[]) => Object.entries(categoryLabels).filter(([key]) => entries.some((t) => looksIn(t).includes(key)));
export const previewPath = (key: string) => `/templates/previews/${key}.webp?v=3`;
export const demoPath = (key: string) => `/templateDemo/${key}`;