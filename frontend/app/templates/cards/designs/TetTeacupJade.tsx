'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Teacup } from '../art/common';
import { Teapot } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetTeacupJade.css',
  bodyClass: 'TetTeacupJade',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Trà Xuân",
    T1: "Mời Nhau Chén Trà, Chúc Năm Mới An Khang",
    T2: "Lời Chúc Đầu Năm",
    T4: "Hẹn Thưởng Trà",
    T5: "Buổi Trà Đầu Xuân",
    T6: "Chúc năm mới an nhiên, thong thả như chén trà xuân.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetTeacupJade({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Teacup />, divider: <Leaves />, closing: <Teapot />, placeholder: <Teacup /> }} />;
}