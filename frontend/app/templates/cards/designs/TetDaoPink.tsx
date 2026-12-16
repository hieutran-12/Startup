'use client';
import { Blossom, DaoBranch } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetDaoPink.css',
  bodyClass: 'TetDaoPink',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Sang",
    T1: "Đào Thắm Đón Xuân, Gửi Ngàn Lời Chúc",
    T2: "Lời Chúc Đầu Xuân",
    T4: "Hẹn Đón Giao Thừa",
    T5: "Mùa Xuân Của Chúng Ta",
    T6: "Chúc năm mới bình an, hạnh phúc ngập tràn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetDaoPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <DaoBranch />, divider: <Leaves />, closing: <DaoBranch />, fall: <Blossom />, placeholder: <DaoBranch /> }} />;
}