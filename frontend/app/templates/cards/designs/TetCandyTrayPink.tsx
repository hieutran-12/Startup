'use client';
import { type DesignProps, CardPage } from '../Card';
import { CandyTray } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import { Confetti, Dot } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetCandyTrayPink.css',
  bodyClass: 'TetCandyTrayPink',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tết Ngọt Ngào",
    T1: "Ngọt Như Mứt Tết, Ấm Như Nhà Mình",
    T2: "Lời Chúc Ngọt Ngào",
    T4: "Hẹn Sang Chúc Tết",
    T5: "Những Ngày Tết Ngọt",
    T6: "Chúc năm mới ngọt ngào, vui tươi trọn vẹn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetCandyTrayPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <CandyTray />, divider: <Confetti />, closing: <CandyTray />, fall: <Dot />, placeholder: <CandyTray /> }} />;
}