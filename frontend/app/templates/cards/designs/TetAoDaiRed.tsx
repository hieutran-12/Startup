'use client';
import { Blossom, MaiBranch } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { AoDai, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetAoDaiRed.css',
  bodyClass: 'TetAoDaiRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Du Xuân",
    T1: "Áo Mới Ngày Xuân, Rạng Rỡ Đón Tết",
    T2: "Lời Chúc Đầu Xuân",
    T4: "Hẹn Du Xuân Chụp Ảnh",
    T5: "Áo Dài Ngày Tết",
    T6: "Chúc năm mới rạng rỡ, xinh tươi như tà áo đỏ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetAoDaiRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <AoDai />, divider: <Leaves />, closing: <MaiBranch />, fall: <Blossom />, placeholder: <AoDai /> }} />;
}