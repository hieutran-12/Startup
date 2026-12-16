'use client';
import { Bicycle, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayBicyclePink.css',
  bodyClass: 'VNWomensDayBicyclePink',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Thu Hà Nội",
    T1: "Chở Em Qua Những Con Phố Mùa Thu",
    T2: "Lời Thương Gửi Em",
    T4: "Hẹn Em Dạo Phố",
    T5: "Những Vòng Xe Kỷ Niệm",
    T6: "Mùa thu nào anh cũng muốn chở em đi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayBicyclePink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Bicycle />, divider: <Leaves />, closing: <Bicycle />, fall: <Petal />, placeholder: <Bicycle /> }} />;
}