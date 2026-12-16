export type PackKey = 'pack6' | 'pack10' | 'pack20' | 'pack50';
type CreditPack = { key: PackKey; credits: number; amount: number };
export const creditPacks: CreditPack[] = [
  { key: 'pack6', credits: 6, amount: 29000 },
  { key: 'pack10', credits: 10, amount: 49000 },
  { key: 'pack20', credits: 20, amount: 89000 },
  { key: 'pack50', credits: 50, amount: 199000 },
];
export const packByKey = (key: string | null): CreditPack | undefined => creditPacks.find((pack) => pack.key === key);
export const packFor = (credits: number): CreditPack => creditPacks.find((pack) => pack.credits >= credits) ?? creditPacks[creditPacks.length - 1];
export const formatVND = (amount: number) => amount.toLocaleString('vi-VN');
export const buyPath = (key: PackKey) => `/buyCredits?pack=${key}`;