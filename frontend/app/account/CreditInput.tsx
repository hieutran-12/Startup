import { NumberInput, type NumberInputProps } from '@mantine/core';
import { goldValue } from './packs';
const shown = (credits: number | string | undefined) => (credits === '' || credits === undefined ? '' : Math.round(Number(credits) * goldValue));
export function CreditInput({ value, min, max, onChange, ...props }: Omit<NumberInputProps, 'onChange' | 'suffix'> & { onChange: (credits: number | string) => void }) {
  return <NumberInput suffix="đ" thousandSeparator="." decimalSeparator="," allowDecimal={false} allowNegative={(min ?? 0) < 0} clampBehavior="none" step={1000} min={min === undefined ? undefined : min * goldValue} max={max === undefined ? undefined : max * goldValue} value={shown(value)} onChange={(v) => onChange(v === '' || v === '-' ? '' : Number(v) / goldValue)} {...props} />;
}