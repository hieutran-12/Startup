'use client';
import { type DesignProps, CardPage } from '../Card';
import { Corner, Flourish } from '../art/common';
import { FruitTray } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetFruitTrayRed.css',
  bodyClass: 'TetFruitTrayRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Kính Chúc Năm Mới",
    T1: "Kính Chúc Gia Đình Năm Mới An Khang",
    T2: "Lời Kính Chúc",
    T4: "Hẹn Về Thăm Nhà",
    T5: "Tết Đoàn Viên",
    T6: "Kính chúc gia đình năm mới an khang, thịnh vượng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetFruitTrayRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <FruitTray />, divider: <Flourish />, closing: <FruitTray />, corner: <Corner />, placeholder: <FruitTray /> }} />;
}