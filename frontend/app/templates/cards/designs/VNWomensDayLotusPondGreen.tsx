'use client';
import { LotusPond } from '../art/vietnameseWomensDay';
import { Leaves, Lotus, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayLotusPondGreen.css',
  bodyClass: 'VNWomensDayLotusPondGreen',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Thanh Khiết",
    T1: "Gửi Em, Thanh Khiết Như Hoa Sen",
    T2: "Lời Thương",
    T4: "Hẹn Em Ngắm Sen",
    T5: "Những Ngày Hè Bên Nhau",
    T6: "Chúc em luôn thanh khiết & an yên.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayLotusPondGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <LotusPond />, divider: <Leaves />, closing: <Lotus />, fall: <Petal />, placeholder: <Lotus /> }} />;
}