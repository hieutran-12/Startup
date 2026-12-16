'use client';
import { Corner, Dot, Flourish } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Kumquat } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetKumquatForest.css',
  bodyClass: 'TetKumquatForest',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Lộc Xuân Phơi Phới",
    T1: "Quất Vàng Trĩu Quả, Năm Mới Phát Tài",
    T2: "Lời Chúc Lộc Xuân",
    T4: "Hẹn Gặp Đầu Năm",
    T5: "Những Ngày Đầu Xuân",
    T6: "Chúc năm mới lộc đầy cành, an khang thịnh vượng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetKumquatForest({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Kumquat />, divider: <Flourish />, closing: <Kumquat />, fall: <Dot />, corner: <Corner />, placeholder: <Kumquat /> }} />;
}