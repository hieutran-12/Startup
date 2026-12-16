'use client';
import { Snowflake, Stocking } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Bunting, Gift } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasStockingRed.css',
  bodyClass: 'ChristmasStockingRed',
  product: 'christmas',
  texts: {
    Greeting: "Ho Ho Ho!",
    T1: "Món Quà Giáng Sinh Gửi Em",
    T2: "Trong Chiếc Tất Có Gì?",
    T3: "Từ Ngày Có Nhau",
    T4: "Hẹn Em Mở Quà",
    T5: "Những Món Quà Kỷ Niệm",
    T6: "Món quà lớn nhất anh nhận được là em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasStockingRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Stocking />, divider: <Bunting />, closing: <Gift />, fall: <Snowflake />, placeholder: <Gift /> }} />;
}