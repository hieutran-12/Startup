'use client';
import { type TemplateOrder, emptyOrder, toOrder } from '@/app/templates/catalog';
import { type Prices, type PricesDTO, defaultPrices, toPrices } from '@/app/prices';
import { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { request } from '@/app/shared';
function liveValue<DTO, T>(path: string, read: (DTO: DTO) => T, initial: T) {
  let value = initial;
  let loading: Promise<T> | null = null;
  const load = () =>
    (loading ??= request<DTO>(path, { auth: false })
      .then((r) => (value = read(r.data)))
      .catch(() => {
        loading = null;
        return value;
      }));
  return {
    current: () => value,
    load,
    // Kèm tham số riêng để không nhận lại bản đang nằm trong bộ nhớ đệm
    refresh: () => (loading = request<DTO>(`${path}?fresh=${Date.now()}`, { auth: false }).then((r) => (value = read(r.data))).catch(() => value)),
  };
}
const livePrices = liveValue<PricesDTO, Prices>('/prices', toPrices, defaultPrices);
const liveOrder = liveValue<Partial<TemplateOrder>, TemplateOrder>('/templates/featured', toOrder, emptyOrder);
function useLive<T>(source: { current: () => T; load: () => Promise<T>; refresh: () => Promise<T> }) {
  const [value, setValue] = useState(source.current);
  useEffect(() => {
    let alive = true;
    void source.load().then((next) => {
      if (alive) setValue(next);
    });
    return () => {
      alive = false;
    };
  }, [source]);
  const refresh = useCallback(() => source.refresh().then(setValue), [source]);
  return { value, refresh };
}
export const usePrices = () => useLive(livePrices);
export const useTemplateOrder = () => useLive(liveOrder).value;
const uncounted = /^\/(admin|invitation|invitationPreview)(\/|$)/;
export function VisitCounter() {
  const pathname = usePathname();
  useEffect(() => {
    if (uncounted.test(pathname)) return;
    void fetch('/api/public/visit', { method: 'POST', keepalive: true }).catch(() => undefined);
  }, [pathname]);
  return null;
}