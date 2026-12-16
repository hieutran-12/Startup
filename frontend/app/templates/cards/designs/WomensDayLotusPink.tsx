'use client';
import { Leaves, Lotus, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayLotusPink.css',
  bodyClass: 'WomensDayLotusPink',
  product: 'womensDay',
  texts: {
    Greeting: "Happy Women's Day",
    T1: "Gửi Người Phụ Nữ Thanh Khiết",
    T2: "Lời Chúc",
    T4: "Lời Mời",
    T5: "Những Ngày An Yên",
    T6: "Chúc bạn luôn thanh khiết & an yên như đóa sen.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayLotusPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Lotus />, divider: <Leaves />, closing: <Lotus />, fall: <Petal />, placeholder: <Lotus /> }} />;
}