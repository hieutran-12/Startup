'use client';
import { type DesignProps, CardPage } from '../Card';
import { Kite, Leaves, Petal } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayKiteBlue.css',
  bodyClass: 'VNWomensDayKiteBlue',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Bay Cao Nhé Em",
    T1: "Gửi Em, Cô Gái Có Những Ước Mơ",
    T2: "Lời Thương",
    T4: "Hẹn Em Thả Diều",
    T5: "Những Chiều Lộng Gió",
    T6: "Chúc em luôn bay cao như cánh diều.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayKiteBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Kite />, divider: <Leaves />, closing: <Kite />, fall: <Petal />, placeholder: <Kite /> }} />;
}