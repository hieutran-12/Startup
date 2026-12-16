'use client';
import { Brush, InkStroke, Seal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetCalligraphyInk.css',
  bodyClass: 'TetCalligraphyInk',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xin Chữ Đầu Xuân",
    T1: "Nét Chữ Đầu Năm, Gửi Trọn Ước Mong",
    T2: "Đôi Dòng Chúc Tết",
    T4: "Hẹn Đi Xin Chữ",
    T5: "Phố Ông Đồ",
    T6: "Chữ Phúc đầu năm, an vui trọn năm.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetCalligraphyInk({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Brush />, divider: <InkStroke />, closing: <Seal />, placeholder: <Brush /> }} />;
}