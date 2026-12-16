'use client';
import { type DesignProps, CardPage } from '../Card';
import { InkStroke, Teacup } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Teapot } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetTeapotCream.css',
  bodyClass: 'TetTeapotCream',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân An Nhiên",
    T1: "Chén Trà Đầu Năm, Chúc Nhau An Lành",
    T2: "Lời Chúc Bình An",
    T4: "Hẹn Thưởng Trà Đầu Xuân",
    T5: "Sáng Mùng Một",
    T6: "Chúc năm mới thong thả, an nhiên mỗi ngày.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetTeapotCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Teapot />, divider: <InkStroke />, closing: <Teacup />, placeholder: <Teapot /> }} />;
}