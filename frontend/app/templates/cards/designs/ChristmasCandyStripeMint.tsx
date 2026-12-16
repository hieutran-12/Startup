'use client';
import { type DesignProps, CardPage } from '../Card';
import { CandyCane, Holly } from '../art/christmas';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Bit } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasCandyStripeMint.css',
  bodyClass: 'ChristmasCandyStripeMint',
  product: 'christmas',
  texts: {
    Greeting: "Sweet Christmas",
    T1: "Giáng Sinh Ngọt Mát Như Kẹo Bạc Hà",
    T2: "Lời Nhắn Ngọt Ngào",
    T3: "Ngọt Ngào Bên Nhau",
    T4: "Hẹn Em Đêm Noel",
    T5: "Những Viên Kẹo Kỷ Niệm",
    T6: "Chúc em một mùa Noel ngọt ngào & mát lành.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasCandyStripeMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <CandyCane />, divider: <Holly />, closing: <CandyCane />, fall: <Bit />, placeholder: <CandyCane /> }} />;
}