'use client';
import { Daisy, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayDaisyPeach.css',
  bodyClass: 'WomensDayDaisyPeach',
  product: 'womensDay',
  texts: {
    Greeting: "Hello Sunshine",
    T1: "Một Đóa Cúc Nhỏ Cho Ngày 8/3",
    T2: "Lời Chúc Vui Vẻ",
    T4: "Hẹn Bạn Nhé",
    T5: "Những Ngày Vui",
    T6: "Chúc bạn luôn tươi tắn & tràn đầy năng lượng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayDaisyPeach({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Daisy />, divider: <Leaves />, closing: <Daisy />, fall: <Petal />, placeholder: <Daisy /> }} />;
}