'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import { Cosmos } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayCosmosPink.css',
  bodyClass: 'WomensDayCosmosPink',
  product: 'womensDay',
  texts: {
    Greeting: "Bloom",
    T1: "Gửi Bạn Một Mùa Cúc Cánh Bướm",
    T2: "Lời Chúc Ngọt Ngào",
    T4: "Hẹn Gặp",
    T5: "Những Mùa Hoa",
    T6: "Chúc bạn luôn nhẹ nhàng & rạng rỡ như cánh hoa trong gió.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayCosmosPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Cosmos />, divider: <Leaves />, closing: <Cosmos />, fall: <Petal />, placeholder: <Cosmos /> }} />;
}