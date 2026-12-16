'use client';
import { type DesignProps, CardPage } from '../Card';
import { InkStroke, Seal } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Couplets } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetCoupletsRed.css',
  bodyClass: 'TetCoupletsRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Cung Chúc Tân Xuân",
    T1: "Câu Đối Đỏ, Chúc Phúc Đầu Năm",
    T2: "Đôi Lời Chúc Tết",
    T4: "Hẹn Chúc Tết",
    T5: "Xuân Về Đất Việt",
    T6: "Phúc lộc đầy nhà, an khang trọn năm.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetCoupletsRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Couplets />, divider: <InkStroke />, closing: <Seal />, placeholder: <Couplets /> }} />;
}