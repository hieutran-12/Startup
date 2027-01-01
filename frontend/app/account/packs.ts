export type PackKey = 'gold290' | 'gold490' | 'gold1290' | 'gold2190' | 'gold5240';
export type CreditPack = { key: PackKey; credits: number; amount: number };
export const creditPacks: CreditPack[] = [
  { key: 'gold290', credits: 290, amount: 29000 },
  { key: 'gold490', credits: 490, amount: 49000 },
  { key: 'gold1290', credits: 1290, amount: 129000 },
  { key: 'gold2190', credits: 2190, amount: 209000 },
  { key: 'gold5240', credits: 5240, amount: 499000 },
];
export const packByKey = (key: string | null): CreditPack | undefined => creditPacks.find((pack) => pack.key === key);
export const formatVND = (amount: number) => amount.toLocaleString('vi-VN');
export const goldValue = 100;
export const minExact = 100;
export const creditText = (credits: number) => `${formatVND(credits * goldValue)}đ`;
export const bonusOf = (pack: { credits: number; amount: number }) => Math.max(0, pack.credits - Math.floor(pack.amount / goldValue));
export const buyPath = (key: PackKey) => `/buyCredits?pack=${key}`;