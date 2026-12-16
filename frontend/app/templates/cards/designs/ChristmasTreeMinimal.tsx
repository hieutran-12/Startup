'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { XmasTree } from '../art/christmas';
import { Dash, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasTreeMinimal.css',
  bodyClass: 'ChristmasTreeMinimal',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Noel Này Có Em",
    T2: "Vài Dòng Cho Em",
    T3: "Bên Nhau",
    T4: "Lời Hẹn",
    T5: "Album",
    T6: "Giáng Sinh an lành, người thương.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasTreeMinimal({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <XmasTree />, divider: <Dash />, closing: <XmasTree />, placeholder: <Star /> }} />;
}