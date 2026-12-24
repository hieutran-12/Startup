import type { ProductKey } from '@/app/products';
import list from './catalog.json';
export type TemplateInfo = { key: string; product: ProductKey; name: string; category: string; description: string; tags: string[]; featured?: boolean; hot?: boolean };
export const categoryLabels: Record<string, string> = { romantic: 'Lãng Mạn', traditional: 'Truyền Thống', nature: 'Thiên Nhiên', elegant: 'Thanh Lịch', cute: 'Dễ Thương', modern: 'Hiện Đại' };
const templateCatalog: TemplateInfo[] = [...(list as TemplateInfo[])].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
export const templateByKey = new Map(templateCatalog.map((t) => [t.key, t]));
export const templatesOf = (product: ProductKey) => templateCatalog.filter((t) => t.product === product);
// keys: mẫu admin chọn nổi bật, hot: mẫu được dùng nhiều nhất (nhiều trước), hidden: mẫu admin đang ẩn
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
export const previewPath = (key: string) => `/templates/previews/${key}.webp`;
export const demoPath = (key: string) => `/templateDemo/${key}`;