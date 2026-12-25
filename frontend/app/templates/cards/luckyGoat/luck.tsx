'use client';
import { type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { type LuckSource, type LuckyState, demoSource, enterLucky, fresh, guestSource } from './reward';
import { APIError, getErrorMessage } from '@/app/shared';
// Phần lì xì của khách đi xuyên các màn: màn nhắc lộc nhận mã, màn lắc phong bao bốc quà
type Luck = {
  demo: boolean;
  state: LuckyState | null;
  checking: boolean;
  error: string | null;
  enter: (code: string) => Promise<boolean>;
  draw: () => Promise<LuckyState | null>;
  restart: () => void;
};
const LuckContext = createContext<Luck | null>(null);
export function useLuck() {
  const luck = useContext(LuckContext);
  if (!luck) throw new Error('useLuck cần nằm trong LuckProvider');
  return luck;
}
const storageKey = (slug: string) => `luckyCode:${slug}`;
// Mã riêng nằm trên đường dẫn khách nhận; đọc xong thì gỡ khỏi thanh địa chỉ để khách gửi lại link không lộ phần của mình
function readCode(slug: string) {
  try {
    const url = new URL(window.location.href);
    const code = url.searchParams.get('loc');
    if (code) {
      sessionStorage.setItem(storageKey(slug), code);
      url.searchParams.delete('loc');
      window.history.replaceState(window.history.state, '', url);
    }
    return code ?? sessionStorage.getItem(storageKey(slug)) ?? '';
  } catch {
    return '';
  }
}
export function LuckProvider({ slug, children }: { slug?: string; children: ReactNode }) {
  const source = useRef<LuckSource | null>(null);
  source.current ??= slug ? null : demoSource();
  const [state, setState] = useState<LuckyState | null>(slug ? null : fresh);
  const [checking, setChecking] = useState(!!slug);
  const [error, setError] = useState<string | null>(null);
  const attempt = useCallback(async (run: () => Promise<LuckyState>) => {
    setError(null);
    try {
      const next = await run();
      setState(next);
      return next;
    } catch (err) {
      setError(err instanceof APIError ? err.message : (getErrorMessage(err) ?? 'Chưa Kết Nối Được, Vui Lòng Thử Lại'));
      return null;
    }
  }, []);
  const enter = useCallback(
    async (code: string) => {
      if (!slug) return true;
      const clean = code.trim().toUpperCase();
      setChecking(true);
      const next = await attempt(() => enterLucky(slug, clean));
      setChecking(false);
      if (!next) return false;
      source.current = guestSource(slug, clean);
      try {
        sessionStorage.setItem(storageKey(slug), clean);
      } catch {
        /* trình duyệt chặn lưu trữ: khách nhập lại mã khi tải lại trang */
      }
      return true;
    },
    [slug, attempt],
  );
  useEffect(() => {
    if (!slug) return;
    const code = readCode(slug);
    if (code) void enter(code);
    else setChecking(false);
  }, [slug, enter]);
  const value = useMemo<Luck>(() => {
    return {
      demo: !slug,
      state,
      checking,
      error,
      enter,
      draw: () => attempt(() => (source.current ? source.current.draw() : Promise.reject(new Error('Chưa có mã khách')))),
      restart: () => {
        if (slug) return;
        source.current = demoSource();
        setState(fresh);
        setError(null);
      },
    };
  }, [slug, state, checking, error, enter, attempt]);
  return <LuckContext value={value}>{children}</LuckContext>;
}
