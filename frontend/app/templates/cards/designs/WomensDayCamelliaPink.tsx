'use client';
import { Camellia, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayCamelliaPink.css',
  bodyClass: 'WomensDayCamelliaPink',
  product: 'womensDay',
  texts: {
    Greeting: "Thank You",
    T1: "Cảm Ơn Người Phụ Nữ Dịu Dàng",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Gặp",
    T5: "Những Khoảnh Khắc",
    T6: "Cảm ơn bạn đã luôn dịu dàng với thế giới này.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayCamelliaPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Camellia />, divider: <Flourish />, closing: <Camellia />, fall: <Petal />, placeholder: <Camellia /> }} />;
}