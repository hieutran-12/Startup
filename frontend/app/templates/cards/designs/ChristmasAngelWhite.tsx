'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish, Star } from '../art/common';
import { Wings } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasAngelWhite.css',
  bodyClass: 'ChristmasAngelWhite',
  product: 'christmas',
  texts: {
    Greeting: "Glory",
    T1: "Em Là Thiên Thần Của Anh",
    T2: "Lời Cầu Chúc",
    T3: "Từ Ngày Có Em",
    T4: "Hẹn Em Đêm Thánh",
    T5: "Những Phép Màu Nhỏ",
    T6: "Cảm ơn em đã đến như một phép màu.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasAngelWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Wings />, divider: <Flourish />, closing: <Star />, fall: <Star />, placeholder: <Star /> }} />;
}