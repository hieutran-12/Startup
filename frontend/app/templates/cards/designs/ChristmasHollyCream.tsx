'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Holly } from '../art/christmas';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasHollyCream.css',
  bodyClass: 'ChristmasHollyCream',
  product: 'christmas',
  texts: {
    Greeting: "Season's Greetings",
    T1: "Giáng Sinh Bình Yên",
    T2: "Lời Nhắn Nhỏ",
    T3: "Mình Đã Cùng Nhau",
    T4: "Lời Hẹn Mùa Đông",
    T5: "Những Ngày Bình Yên",
    T6: "Chỉ mong năm nào cũng được đón Noel cùng em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasHollyCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Holly />, divider: <Leaves />, closing: <Holly />, corner: <Holly />, placeholder: <Holly /> }} />;
}