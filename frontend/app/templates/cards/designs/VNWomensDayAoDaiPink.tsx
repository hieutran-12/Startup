'use client';
import { AoDai, HeartLine, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayAoDaiPink.css',
  bodyClass: 'VNWomensDayAoDaiPink',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Em Gái Việt",
    T1: "Gửi Em, Thướt Tha Tà Áo Dài",
    T2: "Lời Anh Muốn Nói",
    T4: "Hẹn Em",
    T5: "Những Ngày Có Em",
    T6: "Tà áo dài em mặc là điều anh nhớ mãi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayAoDaiPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <AoDai />, divider: <HeartLine />, closing: <AoDai />, fall: <Petal />, placeholder: <AoDai /> }} />;
}