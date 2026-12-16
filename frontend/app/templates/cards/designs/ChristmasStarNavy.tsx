'use client';
import { Constellation, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasStarNavy.css',
  bodyClass: 'ChristmasStarNavy',
  product: 'christmas',
  texts: {
    Greeting: "Silent Night",
    T1: "Đêm Thánh Vô Cùng",
    T2: "Lời Thì Thầm",
    T3: "Ta Đã Đi Cùng Nhau",
    T4: "Lời Hẹn",
    T5: "Những Vì Sao Của Mình",
    T6: "Em là ngôi sao sáng nhất trong đêm Noel của anh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasStarNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Constellation />, divider: <Flourish />, closing: <Star />, fall: <Star />, placeholder: <Star /> }} />;
}