'use client';
import { type ReactNode, useState } from 'react';
import type { ScreenProps } from '../journey/hooks';
import { Flower } from './Art';
export const vouchers = [
  { key: 'T18', name: 'glory' },
  { key: 'T19', name: 'poppy' },
  { key: 'T20', name: 'anemone' },
] as const;
export const VoucherFront = ({ index, title }: { index: number; title: ReactNode }) => (
  <span className="gd-ticket gd-ticketFront">
    <span className="gd-stub">
      <Flower name={vouchers[index].name} className="" />
    </span>
    <span className="gd-ticketText">
      <b>{title}</b>
      <small>Số {index + 1}</small>
    </span>
  </span>
);
export function Vouchers({ w, next }: ScreenProps) {
  const [open, setOpen] = useState(() => vouchers.map(() => false));
  const ready = open.every(Boolean);
  return (
    <div className="jn-body gd-vouchers">
      <h2 className="jn-title jn-small">{w.t('T16')}</h2>
      <div className="gd-tickets">
        {vouchers.map(({ key }, i) => (
          <button key={key} type="button" className="gd-flip" data-open={open[i] || undefined} disabled={open[i]} aria-label={open[i] ? undefined : `${w.t('T17')} số ${i + 1}, chạm để lật`} onClick={() => setOpen((list) => list.map((on, at) => on || at === i))}>
            <VoucherFront index={i} title={w.t('T17')} />
            <span className="gd-ticket gd-ticketBack" aria-hidden={!open[i]}>
              {w.t(key)}
            </span>
          </button>
        ))}
      </div>
      <div className="gd-below" aria-live="polite">
        {ready ? (
          <button type="button" className="jn-button" onClick={next}>
            {w.t('T22')}
          </button>
        ) : (
          <p className="jn-lead jn-hint">{w.t('T21')}</p>
        )}
      </div>
    </div>
  );
}
