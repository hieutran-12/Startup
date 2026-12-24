import { type Prices, type PricesDTO, defaultPrices, toPrices } from '@/app/_lib/prices';
import { APIOrigin } from '@/app/_lib/environment';
let last = defaultPrices;
export async function loadPrices(): Promise<Prices> {
  try {
    const response = await fetch(`${APIOrigin}/api/prices`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (response.ok) last = toPrices((await response.json()) as PricesDTO);
  } catch {}
  return last;
}