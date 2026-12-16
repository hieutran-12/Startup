'use client';
import { Lanterns, Lotus, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetLotusPagoda.css',
  bodyClass: 'TetLotusPagoda',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Đầu Năm Cầu An",
    T1: "Lễ Chùa Đầu Xuân, Cầu Bình An Cả Năm",
    T2: "Lời Chúc Bình An",
    T4: "Hẹn Đi Lễ Chùa",
    T5: "Xuân An Lành",
    T6: "Chúc năm mới thân tâm an lạc, vạn sự cát tường.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetLotusPagoda({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Lotus />, divider: <Lanterns />, closing: <Lotus />, fall: <Petal />, placeholder: <Lotus /> }} />;
}