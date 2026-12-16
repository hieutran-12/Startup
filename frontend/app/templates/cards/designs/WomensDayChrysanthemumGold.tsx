'use client';
import { Chrysanthemum, Corner, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayChrysanthemumGold.css',
  bodyClass: 'WomensDayChrysanthemumGold',
  product: 'womensDay',
  texts: {
    Greeting: "Kính Chúc",
    T1: "Gửi Người Phụ Nữ Con Kính Yêu",
    T2: "Lời Tri Ân",
    T4: "Bữa Cơm Sum Họp",
    T5: "Những Năm Tháng Bên Nhau",
    T6: "Chúc mẹ luôn mạnh khỏe, an vui & trường thọ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayChrysanthemumGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Chrysanthemum />, divider: <Flourish />, closing: <Chrysanthemum />, fall: <Petal />, corner: <Corner />, placeholder: <Chrysanthemum /> }} />;
}