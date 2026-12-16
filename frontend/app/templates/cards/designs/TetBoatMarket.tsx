'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Blossom } from '../art/lunarNewYear';
import { Boat, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetBoatMarket.css',
  bodyClass: 'TetBoatMarket',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Miền Tây",
    T1: "Ghe Hoa Về Bến, Xuân Sang Rộn Ràng",
    T2: "Lời Chúc Quê Nhà",
    T4: "Hẹn Về Quê Ăn Tết",
    T5: "Sông Nước Ngày Xuân",
    T6: "Chúc năm mới mưa thuận gió hòa, nhà nhà ấm no.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetBoatMarket({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Boat />, divider: <Leaves />, closing: <Boat />, fall: <Blossom />, placeholder: <Boat /> }} />;
}