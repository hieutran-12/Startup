export type InApp = { name: string; isAndroid: boolean };
const apps: [RegExp, string][] = [
  [/zalo/i, 'Zalo'],
  [/messenger|orca/i, 'Messenger'],
  [/instagram/i, 'Instagram'],
  [/fban|fbav|fb_iab/i, 'Facebook'],
  [/tiktok|musical_ly|bytedancewebview/i, 'TikTok'],
  [/\bline\//i, 'Line'],
];
export function detectInApp(agent: string): InApp | null {
  const isAndroid = /android/i.test(agent);
  if (!isAndroid && !/iphone|ipad|ipod/i.test(agent)) return null;
  const name = apps.find(([pattern]) => pattern.test(agent))?.[1];
  return name ? { name, isAndroid } : null;
}
export function chromeIntent(url: string): string {
  const { protocol, host, pathname, search } = new URL(url);
  return `intent://${host}${pathname}${search}#Intent;scheme=${protocol.slice(0, -1)};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url)};end`;
}