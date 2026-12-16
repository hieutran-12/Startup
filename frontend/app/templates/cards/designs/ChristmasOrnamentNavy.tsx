'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish, Star } from '../art/common';
import { Ornaments } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasOrnamentNavy.css',
  bodyClass: 'ChristmasOrnamentNavy',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Mùa Giáng Sinh Của Hai Ta",
    T2: "Lời Chúc Mùa Đông",
    T3: "Những Mùa Đông Đã Qua",
    T4: "Hẹn Em Đêm Noel",
    T5: "Kỷ Niệm Mùa Lễ Hội",
    T6: "Cảm ơn em đã làm mùa đông của anh lấp lánh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasOrnamentNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Ornaments />, divider: <Flourish />, closing: <Star />, fall: <Star />, placeholder: <Star /> }} />;
}