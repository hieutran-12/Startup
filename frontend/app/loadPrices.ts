import { type Prices, type PricesDTO, defaultPrices, toPrices } from '@/app/prices';
import { APIOrigin } from '@/app/environment';
// Lỗi mạng thì giữ giá lấy được gần nhất, không quay về giá gốc trong mã
let last = defaultPrices;
export async function loadPrices(): Promise<Prices> {
  try {
    const response = await fetch(`${APIOrigin}/api/prices`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (response.ok) last = toPrices((await response.json()) as PricesDTO);
  } catch {}
  return last;
}