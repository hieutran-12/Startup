'use client';
import { Hydrangea, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayHydrangeaPurple.css',
  bodyClass: 'VNWomensDayHydrangeaPurple',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Dalat In Love",
    T1: "Gửi Em Chút Mộng Mơ Đà Lạt",
    T2: "Lời Nhắn Mộng Mơ",
    T4: "Hẹn Em",
    T5: "Những Chuyến Đi",
    T6: "Chúc em luôn mộng mơ & được yêu thương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayHydrangeaPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Hydrangea />, divider: <Leaves />, closing: <Hydrangea />, fall: <Petal />, placeholder: <Hydrangea /> }} />;
}