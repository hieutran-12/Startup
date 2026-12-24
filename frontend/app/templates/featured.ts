import { type TemplateOrder, emptyOrder, toOrder } from './catalog';
import { APIOrigin } from '@/app/_lib/environment';
let last = emptyOrder;
export async function loadFeatured(): Promise<TemplateOrder> {
  try {
    const response = await fetch(`${APIOrigin}/api/templates/featured`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (response.ok) last = toOrder((await response.json()) as Partial<TemplateOrder>);
  } catch {}
  return last;
}