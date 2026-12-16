'use client';
import { GiftStack, Snowflake, Stocking } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Bunting } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasStockingPlaid.css',
  bodyClass: 'ChristmasStockingPlaid',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Món Quà Noel Gửi Em",
    T2: "Trong Chiếc Tất Có Gì?",
    T3: "Những Mùa Noel Bên Nhau",
    T4: "Hẹn Em Mở Quà",
    T5: "Những Món Quà Kỷ Niệm",
    T6: "Món quà anh muốn nhất năm nay là em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasStockingPlaid({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Stocking />, divider: <Bunting />, closing: <GiftStack />, fall: <Snowflake />, placeholder: <Stocking /> }} />;
}