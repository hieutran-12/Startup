'use client';
import { type TemplateInfo, labelsOf, looksIn, looksOf } from './catalog';
import { useDeferredValue, useMemo, useState } from 'react';
import styles from './page.module.css';
export type FilterValue = { query: string; types: string[] };
export const noFilter: FilterValue = { query: '', types: [] };
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
const wordsOf = (text: string) => text.normalize('NFC').toLowerCase().split(/[^\p{L}\p{N}/]+/u).filter(Boolean);
const startsWithAll = (words: string[], tokens: string[]) => tokens.every((token) => words.some((word) => word.startsWith(token)));
export function writeParams(values: Record<string, string>) {
  const pageURL = new URL(window.location.href);
  Object.entries(values).forEach(([name, value]) => (value ? pageURL.searchParams.set(name, value) : pageURL.searchParams.delete(name)));
  const query = pageURL.searchParams.toString().replace(/%2C/g, ',');
  const next = `${pageURL.pathname}${query && `?${query}`}${pageURL.hash}`;
  if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) window.history.replaceState(window.history.state, '', next);
}
export function useFilter(entries: TemplateInfo[], initial = noFilter) {
  const [value, setValue] = useState(initial);
  const query = useDeferredValue(value.query);
  const { types } = value;
  const index = useMemo(() => entries.map((entry) => ({ entry, looks: looksIn(entry), words: wordsOf([entry.name, ...labelsOf(entry)].join(' ')) })), [entries]);
  const shown = useMemo(() => {
    const tokens = wordsOf(query);
    const plain = tokens.map(fold);
    const typed = types.length ? index.filter((item) => item.looks.some((look) => types.includes(look))) : index;
    const exact = plain.some((token, i) => token !== tokens[i]) ? typed.filter((item) => startsWithAll(item.words, tokens)) : [];
    const found = exact.length ? exact : typed.filter((item) => startsWithAll(item.words.map(fold), plain));
    return found.map((item) => item.entry);
  }, [index, types, query]);
  return { value, setValue, shown, looks: useMemo(() => looksOf(entries), [entries]) };
}
export function FilterBar({ value, onChange, looks, count }: { value: FilterValue; onChange: (value: FilterValue) => void; looks: [string, string][]; count: number }) {
  const { query, types } = value;
  const toggle = (key: string) => onChange({ query, types: types.includes(key) ? types.filter((type) => type !== key) : [...types, key] });
  return (
    <div className={styles.filterBar} role="search">
      <label className={styles.search}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        <input type="search" value={query} onChange={(event) => onChange({ query: event.target.value, types })} placeholder="Tìm Theo Tên, Màu, Hoa..." aria-label="Tìm Mẫu Thiệp" enterKeyHint="search" autoComplete="off" maxLength={60} />
        {query && (
          <button type="button" onClick={() => onChange({ query: '', types })} aria-label="Xóa Chữ Đang Tìm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </label>
      {looks.length > 1 && (
        <div className={styles.looks} role="group" aria-label="Lọc Theo Phong Cách">
          <button type="button" className={`${styles.chip} ${types.length ? '' : styles.chipOn}`} aria-pressed={!types.length} onClick={() => onChange({ query, types: [] })}>
            Tất Cả
          </button>
          {looks.map(([key, label]) => (
            <button key={key} type="button" className={`${styles.chip} ${types.includes(key) ? styles.chipOn : ''}`} aria-pressed={types.includes(key)} onClick={() => toggle(key)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <span className={styles.count} role="status">{count} Mẫu</span>
    </div>
  );
}
export function NoMatch({ onReset }: { onReset: () => void }) {
  return (
    <div className={styles.noMatch}>
      <p>Chưa Có Mẫu Nào Khớp</p>
      <button type="button" className={styles.chip} onClick={onReset}>
        Xem Tất Cả Mẫu
      </button>
    </div>
  );
}