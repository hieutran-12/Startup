'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { XmasTree } from '../art/christmas';
import { Dash, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasTreeGold.css',
  bodyClass: 'ChristmasTreeGold',
  product: 'christmas',
  texts: {
    Greeting: "Merry & Bright",
    T1: "Giáng Sinh Lấp Lánh Bên Em",
    T2: "Lời Chúc",
    T3: "Bên Nhau",
    T4: "Hẹn Em",
    T5: "Những Mùa Lễ Hội",
    T6: "Chúc em một mùa Giáng Sinh lấp lánh như ánh đèn.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasTreeGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <XmasTree />, divider: <Dash />, closing: <XmasTree />, fall: <Star />, placeholder: <Star /> }} />;
}