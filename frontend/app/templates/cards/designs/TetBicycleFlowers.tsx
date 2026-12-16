'use client';
import { type DesignProps, CardPage } from '../Card';
import { Bicycle, Leaves } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Blossom } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetBicycleFlowers.css',
  bodyClass: 'TetBicycleFlowers',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Phố Xuân",
    T1: "Xe Hoa Dạo Phố, Xuân Về Bên Ta",
    T2: "Lời Chúc Ngày Xuân",
    T4: "Hẹn Dạo Phố Xuân",
    T5: "Hà Nội Ngày Giáp Tết",
    T6: "Chúc năm mới bình yên như những sáng phố xuân.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetBicycleFlowers({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Bicycle />, divider: <Leaves />, closing: <Bicycle />, fall: <Blossom />, placeholder: <Bicycle /> }} />;
}