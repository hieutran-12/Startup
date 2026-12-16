'use client';
import { type DesignProps, CardPage } from '../Card';
import { Bow, Dash, Gift } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasRibbonRed.css',
  bodyClass: 'ChristmasRibbonRed',
  product: 'christmas',
  texts: {
    Greeting: "Gift For You",
    T1: "Em Là Món Quà Của Anh",
    T2: "Mở Quà Nhé",
    T3: "Ngày Mình Thành Đôi",
    T4: "Lời Hẹn",
    T5: "Kỷ Niệm",
    T6: "Món quà Giáng Sinh tuyệt nhất là em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasRibbonRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Bow />, divider: <Dash />, closing: <Gift />, placeholder: <Gift /> }} />;
}