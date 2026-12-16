'use client';
import { Corner, Dot, Flourish } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { CandyTray } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetCandyLacquer.css',
  bodyClass: 'TetCandyLacquer',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tân Niên Khang Thái",
    T1: "Mời Nhau Chút Ngọt, Chúc Xuân Viên Mãn",
    T2: "Lời Chúc Viên Mãn",
    T4: "Hẹn Sang Chúc Tết",
    T5: "Ngày Xuân Sum Họp",
    T6: "Chúc năm mới viên mãn, ngọt ngào trọn vẹn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetCandyLacquer({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <CandyTray />, divider: <Flourish />, closing: <CandyTray />, fall: <Dot />, corner: <Corner />, placeholder: <CandyTray /> }} />;
}