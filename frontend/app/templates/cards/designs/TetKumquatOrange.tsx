'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Kumquat } from '../art/lunarNewYear';
import { Dot, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetKumquatOrange.css',
  bodyClass: 'TetKumquatOrange',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Lộc Xuân Đầy Nhà",
    T1: "Quất Sai Trĩu Quả, Lộc Đến Đầy Nhà",
    T2: "Lời Chúc Sung Túc",
    T4: "Hẹn Chúc Tết",
    T5: "Ngày Xuân Ấm Áp",
    T6: "Chúc một năm sung túc, lộc đầy cành.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetKumquatOrange({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Kumquat />, divider: <Leaves />, closing: <Kumquat />, fall: <Dot />, placeholder: <Kumquat /> }} />;
}