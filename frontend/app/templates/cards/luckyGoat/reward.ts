import { APIError, request } from '@/app/shared';
// Cùng quy tắc với backend/app/modules/luckyMoney/engine.py; bản ở máy khách chỉ dùng cho xem thử, tiền thật luôn do máy chủ bốc
export const denominations = [10_000, 20_000, 50_000, 100_000, 200_000] as const;
export type LuckyState = { name: string; amount: number | null; soldOut: boolean };
export type LuckSource = { draw: () => Promise<LuckyState> };
export const formatMoney = (value: number) => `${value.toLocaleString('vi-VN')}đ`;
const baseWeights: Record<number, number> = { 10_000: 100, 20_000: 90, 50_000: 70, 100_000: 50, 200_000: 35 };
export function pick(left: Record<number, number>, roll: () => number): number | null {
  const values = denominations.filter((value) => left[value] > 0);
  const weights = values.map((value) => left[value] * baseWeights[value]);
  let target = roll() * weights.reduce((sum, weight) => sum + weight, 0);
  for (const [i, value] of values.entries()) {
    if (target < weights[i] || i === values.length - 1) return value;
    target -= weights[i];
  }
  return null;
}
export const fresh: LuckyState = { name: '', amount: null, soldOut: false };
// Quỹ giả lập theo ví dụ 10 phong bao, sống trong trang và mất khi tải lại
export function demoSource(): LuckSource {
  const left: Record<number, number> = { 10_000: 3, 20_000: 3, 50_000: 2, 100_000: 1, 200_000: 1 };
  let state = fresh;
  return {
    draw: async () => {
      if (state.amount !== null) return state;
      const amount = pick(left, Math.random);
      if (amount !== null) left[amount] -= 1;
      return (state = { ...state, amount, soldOut: amount === null });
    },
  };
}
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
// Cả nhà cùng rung một lúc dễ chạm nhau ở máy chủ; các lượt này gọi lại an toàn vì kết quả của mỗi khách chỉ ghi một lần
async function send(slug: string, path: string, body: object, tries = 6): Promise<LuckyState> {
  for (let i = 0; ; i++) {
    try {
      return (await request<LuckyState>(`/public/invitations/${encodeURIComponent(slug)}/lucky${path}`, { method: 'POST', body, auth: false })).data;
    } catch (err) {
      const busy = err instanceof APIError ? err.code === 'luckyBusy' || err.code === 'rateLimited' || err.status >= 500 : true;
      if (!busy || i + 1 >= tries) throw err;
      await wait(250 + Math.random() * 350 * (i + 1));
    }
  }
}
export const enterLucky = (slug: string, code: string) => send(slug, '', { code });
export const guestSource = (slug: string, code: string): LuckSource => ({
  draw: () => send(slug, '/draw', { code }),
});
