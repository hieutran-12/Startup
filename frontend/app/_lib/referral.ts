export const referralRules = { discount: 10, first: 15, second: 10, holdDays: 7, minWithdrawal: 500 };
const storageKey = 'vowsReferral';
const keepDays = 30;
const clean = (value: string | null) => {
  const code = (value ?? '').trim().toUpperCase();
  return /^[A-HJ-NP-Z2-9]{6}$/.test(code) ? code : null;
};
export function captureReferral() {
  const code = clean(new URLSearchParams(window.location.search).get('ref'));
  if (!code) return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify({ code, at: Date.now() }));
  } catch {
    return;
  }
}
export function readReferral(): string {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? 'null') as { code?: string; at?: number } | null;
    return saved?.at && Date.now() - saved.at < keepDays * 86_400_000 ? (clean(saved.code ?? null) ?? '') : '';
  } catch {
    return '';
  }
}
export function withReferral(href: string): string {
  const code = readReferral();
  if (!code) return href;
  const target = new URL(href);
  target.searchParams.set('ref', code);
  return target.href;
}
export function clearReferral() {
  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    return;
  }
}