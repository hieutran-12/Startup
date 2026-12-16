'use client';
import { Dahlia, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayDahliaBurgundy.css',
  bodyClass: 'WomensDayDahliaBurgundy',
  product: 'womensDay',
  texts: {
    Greeting: "Femme Fatale",
    T1: "Gửi Người Phụ Nữ Quyến Rũ",
    T2: "Lời Chúc",
    T4: "Hẹn Bữa Tối",
    T5: "Khoảnh Khắc",
    T6: "Chúc bạn luôn quyến rũ & tự tin theo cách riêng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayDahliaBurgundy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Dahlia />, divider: <Flourish />, closing: <Dahlia />, fall: <Petal />, placeholder: <Dahlia /> }} />;
}