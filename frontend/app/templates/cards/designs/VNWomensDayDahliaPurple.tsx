'use client';
import { Dahlia, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayDahliaPurple.css',
  bodyClass: 'VNWomensDayDahliaPurple',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Ma Chérie",
    T1: "Gửi Em, Người Con Gái Kiêu Sa",
    T2: "Lời Từ Trái Tim",
    T4: "Hẹn Em Bữa Tối",
    T5: "Khoảnh Khắc",
    T6: "Em kiêu sa mà dịu dàng như đóa thược dược.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayDahliaPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Dahlia />, divider: <Flourish />, closing: <Dahlia />, fall: <Petal />, placeholder: <Dahlia /> }} />;
}