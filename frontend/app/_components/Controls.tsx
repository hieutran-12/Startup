'use client';
import { type ReactNode, useId, useState } from 'react';
import styles from './Controls.module.css';
import { Alert, Switch } from '@mantine/core';
export function Heading({ title, action, ID }: { title: string; action?: ReactNode; ID?: string }) {
  return (
    <div className={styles.head}>
      <h3 id={ID} className={styles.title} data-title>
        {title}
      </h3>
      {action}
    </div>
  );
}
export function Panel({ title, action, anchor, quiet, children }: { title?: string; action?: ReactNode; anchor?: string; quiet?: boolean; children: ReactNode }) {
  const ID = useId();
  return (
    <section className={styles.panel} id={anchor} data-quiet={quiet || undefined} aria-labelledby={title ? ID : undefined}>
      <div className={styles.body}>
        {title && <Heading title={title} action={action} ID={ID} />}
        {children}
      </div>
    </section>
  );
}
export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (value: T) => void }) {
  return (
    <div className={styles.choice} role="group" aria-label={label}>
      {options.map(([key, name]) => (
        <button key={key} type="button" aria-pressed={value === key} onClick={() => onChange(key)}>
          {name}
        </button>
      ))}
    </div>
  );
}
export function Toggle({ label, value, onSave }: { label: string; value: boolean; onSave: (value: boolean) => Promise<string | null> }) {
  const [pending, setPending] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const change = async (next: boolean) => {
    setPending(next);
    setError(await onSave(next));
    setPending(null);
  };
  return (
    <>
      <Switch label={label} checked={pending ?? value} disabled={pending !== null} onChange={(e) => void change(e.currentTarget.checked)} />
      {error && <Alert color="red">{error}</Alert>}
    </>
  );
}