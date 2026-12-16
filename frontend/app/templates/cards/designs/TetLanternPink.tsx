'use client';
import { Blossom, TetLanterns } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { HeartLine } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetLanternPink.css',
  bodyClass: 'TetLanternPink',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Yêu Thương",
    T1: "Đèn Hồng Treo Cao, Xuân Thêm Yêu Thương",
    T2: "Lời Chúc Yêu Thương",
    T4: "Hẹn Đón Xuân Cùng Nhau",
    T5: "Xuân Này Có Nhau",
    T6: "Chúc năm mới ngập tràn yêu thương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetLanternPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <TetLanterns />, divider: <HeartLine />, closing: <TetLanterns />, fall: <Blossom />, placeholder: <TetLanterns /> }} />;
}