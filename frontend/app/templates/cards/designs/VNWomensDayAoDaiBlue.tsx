'use client';
import { AoDai, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { NonLa } from '../art/vietnameseWomensDay';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayAoDaiBlue.css',
  bodyClass: 'VNWomensDayAoDaiBlue',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Duyên Dáng Việt Nam",
    T1: "Gửi Em, Tà Áo Dài Thướt Tha",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Những Ngày Bên Em",
    T6: "Em đẹp nhất trong tà áo dài ngày lễ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayAoDaiBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <AoDai />, divider: <Flourish />, closing: <NonLa />, fall: <Petal />, placeholder: <AoDai /> }} />;
}