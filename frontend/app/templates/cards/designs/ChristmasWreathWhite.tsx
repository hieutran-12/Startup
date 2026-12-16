'use client';
import { type DesignProps, CardPage } from '../Card';
import { Holly, Wreath } from '../art/christmas';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasWreathWhite.css',
  bodyClass: 'ChristmasWreathWhite',
  product: 'christmas',
  texts: {
    Greeting: "Season Of Love",
    T1: "Mùa Yêu Thương",
    T2: "Vài Dòng Cho Em",
    T3: "Bên Nhau",
    T4: "Lời Hẹn",
    T5: "Album",
    T6: "Giáng Sinh an lành, người thương.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasWreathWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Wreath />, divider: <Dash />, closing: <Wreath />, placeholder: <Holly /> }} />;
}