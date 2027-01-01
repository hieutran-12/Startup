'use client';
import { type FilterValue, FilterBar, NoMatch, noFilter, useFilter, writeParams } from './Filter';
import { isProductKey } from '@/app/_lib/products';
import type { TemplateInfo } from './catalog';
import { TemplateGallery } from './gallery';
import { useEffect } from 'react';
export function TemplateBrowser({ entries, initial, filter }: { entries: TemplateInfo[]; initial: TemplateInfo | null; filter: FilterValue }) {
  const { value, setValue, shown, looks } = useFilter(entries, filter);
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get('product');
    const product = isProductKey(raw) && raw !== 'wedding' ? raw : '';
    writeParams({ product, category: '', type: value.types.join(','), q: value.query.trim() });
  }, [value]);
  return (
    <>
      <FilterBar value={value} onChange={setValue} looks={looks} count={shown.length} />
      <TemplateGallery entries={shown} initial={initial} types={value.types} />
      {shown.length === 0 && <NoMatch onReset={() => setValue(noFilter)} />}
    </>
  );
}