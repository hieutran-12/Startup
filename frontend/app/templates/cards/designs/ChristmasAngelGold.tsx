'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Wings } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasAngelGold.css',
  bodyClass: 'ChristmasAngelGold',
  product: 'christmas',
  texts: {
    Greeting: "Glory To God",
    T1: "Em Là Thiên Thần Đêm Thánh Của Anh",
    T2: "Lời Cầu Chúc",
    T3: "Từ Ngày Có Em",
    T4: "Hẹn Em Đêm Thánh",
    T5: "Những Phép Màu",
    T6: "Cảm ơn em đã đến như một phép màu đêm Giáng Sinh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasAngelGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Wings />, divider: <Flourish />, closing: <Star />, fall: <Star />, corner: <Corner />, placeholder: <Star /> }} />;
}