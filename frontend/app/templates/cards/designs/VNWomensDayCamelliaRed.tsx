'use client';
import { Camellia, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayCamelliaRed.css',
  bodyClass: 'VNWomensDayCamelliaRed',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Ma Chérie",
    T1: "Gửi Người Con Gái Anh Thương",
    T2: "Lời Từ Trái Tim",
    T4: "Hẹn Em Bữa Tối",
    T5: "Khoảnh Khắc Của Mình",
    T6: "Yêu em, hôm nay & mọi ngày.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayCamelliaRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Camellia />, divider: <Flourish />, closing: <Camellia />, fall: <Petal />, placeholder: <Camellia /> }} />;
}