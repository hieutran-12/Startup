'use client';
import { Blossom, DaoBranch } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { HeartLine } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetDaoWine.css',
  bodyClass: 'TetDaoWine',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tết Bên Nhau",
    T1: "Xuân Này Mình Bên Nhau",
    T2: "Lời Thương Ngày Tết",
    T4: "Hẹn Nhau Du Xuân",
    T5: "Tết Của Hai Ta",
    T6: "Chúc mình một năm mới thương nhau nhiều hơn nữa.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetDaoWine({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <DaoBranch />, divider: <HeartLine />, closing: <DaoBranch />, fall: <Blossom />, placeholder: <DaoBranch /> }} />;
}