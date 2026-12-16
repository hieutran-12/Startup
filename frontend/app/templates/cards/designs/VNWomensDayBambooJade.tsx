'use client';
import { Bamboo, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayBambooJade.css',
  bodyClass: 'VNWomensDayBambooJade',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Mừng Ngày 20/10",
    T1: "Gửi Em, Thanh Tao Như Trúc",
    T2: "Lời Thương",
    T4: "Lời Hẹn",
    T5: "Những Ngày Bên Em",
    T6: "Chúc em luôn thanh thản, bình yên.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayBambooJade({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Bamboo />, divider: <Leaves />, closing: <Bamboo />, fall: <Petal />, placeholder: <Bamboo /> }} />;
}