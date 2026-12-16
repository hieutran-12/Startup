'use client';
import { type DesignProps, CardPage } from '../Card';
import { DaoBranch } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TetDaoMinimal.css',
  bodyClass: 'TetDaoMinimal',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Lunar New Year",
    T1: "Chúc Mừng Năm Mới",
    T2: "Đôi Lời Gửi Bạn",
    T4: "Hẹn Gặp Đầu Năm",
    T5: "Xuân Này",
    T6: "Một năm mới nhẹ nhàng & thật nhiều niềm vui.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetDaoMinimal({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <DaoBranch />, divider: <Dash />, closing: <DaoBranch />, placeholder: <DaoBranch /> }} />;
}