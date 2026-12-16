'use client';
import { type DesignProps, CardPage } from '../Card';
import { FruitTray } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetFruitTrayCream.css',
  bodyClass: 'TetFruitTrayCream',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tết Đoàn Viên",
    T1: "Mâm Ngũ Quả, Ước Nguyện Đủ Đầy",
    T2: "Lời Chúc Đủ Đầy",
    T4: "Hẹn Về Đón Tết",
    T5: "Bên Mâm Cơm Ngày Tết",
    T6: "Chúc nhà nhà đầy đủ, người người bình an.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetFruitTrayCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <FruitTray />, divider: <Leaves />, closing: <FruitTray />, placeholder: <FruitTray /> }} />;
}