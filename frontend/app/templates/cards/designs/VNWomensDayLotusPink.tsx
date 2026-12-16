'use client';
import { Flourish, Lotus, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayLotusPink.css',
  bodyClass: 'VNWomensDayLotusPink',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Mừng 20 Tháng 10",
    T1: "Thanh Khiết Như Sen",
    T2: "Đôi Lời Gửi Em",
    T4: "Lời Hẹn",
    T5: "Khoảnh Khắc",
    T6: "Chúc em luôn bình an, dịu dàng & hạnh phúc.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayLotusPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Lotus />, divider: <Flourish />, closing: <Lotus />, fall: <Petal />, placeholder: <Lotus /> }} />;
}