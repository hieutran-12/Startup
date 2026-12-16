'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Lily } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayLilyGreen.css',
  bodyClass: 'VNWomensDayLilyGreen',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "For Her",
    T1: "Gửi Em, Người Phụ Nữ Hiện Đại",
    T2: "Vài Dòng Cho Em",
    T4: "Hẹn Gặp",
    T5: "Album",
    T6: "Chúc em luôn tự tin bước trên con đường của mình.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayLilyGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Lily />, divider: <Dash />, closing: <Lily />, placeholder: <Lily /> }} />;
}