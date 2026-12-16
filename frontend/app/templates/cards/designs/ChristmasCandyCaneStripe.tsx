'use client';
import { type DesignProps, CardPage } from '../Card';
import { CandyCane, Holly } from '../art/christmas';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Bit } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasCandyCaneStripe.css',
  bodyClass: 'ChristmasCandyCaneStripe',
  product: 'christmas',
  texts: {
    Greeting: "Sweet Christmas",
    T1: "Ngọt Ngào Mùa Giáng Sinh",
    T2: "Gửi Chút Ngọt Ngào",
    T3: "Ngọt Ngào Bên Nhau",
    T4: "Hẹn Em Đêm Noel",
    T5: "Những Viên Kẹo Kỷ Niệm",
    T6: "Chúc em một Giáng Sinh ngọt như kẹo!",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasCandyCaneStripe({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <CandyCane />, divider: <Holly />, closing: <CandyCane />, fall: <Bit />, placeholder: <CandyCane /> }} />;
}