'use client';
import { type DesignProps, CardPage } from '../Card';
import { InkStroke, Seal } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetSealModern.css',
  bodyClass: 'TetSealModern',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân",
    T1: "An Khang Thịnh Vượng",
    T2: "Đôi Lời Đầu Năm",
    T4: "Hẹn Gặp Đầu Xuân",
    T5: "Năm Mới",
    T6: "Vạn sự như ý, an khang thịnh vượng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetSealModern({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Seal />, divider: <InkStroke />, closing: <Seal />, placeholder: <Seal /> }} />;
}