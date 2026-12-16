'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasStarGold.css',
  bodyClass: 'ChristmasStarGold',
  product: 'christmas',
  texts: {
    Greeting: "O Holy Night",
    T1: "Em Là Ngôi Sao Của Anh",
    T2: "Lời Thương",
    T3: "Từ Ngày Có Em",
    T4: "Hẹn Em Đêm Thánh",
    T5: "Những Đêm Sáng Sao",
    T6: "Giữa muôn vì sao, anh chỉ nhìn thấy em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasStarGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Star />, divider: <Flourish />, closing: <Star />, fall: <Star />, corner: <Corner />, placeholder: <Star /> }} />;
}