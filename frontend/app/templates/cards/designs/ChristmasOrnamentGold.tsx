'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Ornaments } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasOrnamentGold.css',
  bodyClass: 'ChristmasOrnamentGold',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Giáng Sinh An Lành Bên Em",
    T2: "Lời Chúc Mùa Đông",
    T3: "Những Mùa Đông Bên Nhau",
    T4: "Đêm Giáng Sinh Của Mình",
    T5: "Kỷ Niệm Mùa Lễ Hội",
    T6: "Cảm ơn em đã là món quà đẹp nhất của anh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasOrnamentGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Ornaments />, divider: <Flourish />, closing: <Star />, fall: <Star />, corner: <Corner />, placeholder: <Star /> }} />;
}