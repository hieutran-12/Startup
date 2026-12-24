import { type CreditPack, type PackKey, creditPacks } from '@/app/account/packs';
import { type ProductKey, joinWords, products } from '@/app/products';
export type PricesDTO = { products: Record<ProductKey, number>; packs: Record<PackKey, { credits: number; amount: number }> };
export type Prices = { costs: Record<ProductKey, number>; packs: CreditPack[] };
// Giá gốc trong mã, dùng khi chưa lấy được giá admin đặt
export const defaultPrices: Prices = { costs: Object.fromEntries(products.map((p) => [p.key, p.credits])) as Record<ProductKey, number>, packs: creditPacks };
export const toPrices = (DTO: PricesDTO): Prices => ({ costs: { ...defaultPrices.costs, ...DTO.products }, packs: creditPacks.map((pack) => ({ ...pack, ...DTO.packs[pack.key] })) });
export const packFor = (packs: CreditPack[], credits: number): CreditPack => {
  const sorted = [...packs].sort((a, b) => a.credits - b.credits);
  return sorted.find((pack) => pack.credits >= credits) ?? sorted[sorted.length - 1];
};
export function costText(costs: Prices['costs']) {
  const groups = new Map<number, string[]>();
  for (const product of products) groups.set(costs[product.key], [...(groups.get(costs[product.key]) ?? []), product.audience === 'guests' ? product.name : product.short]);
  return [...groups].map(([cost, names]) => `${cost} V Cho ${names[0].startsWith('Thiệp') ? '' : 'Thiệp '}${joinWords(names, '&')}`).join(', ');
}