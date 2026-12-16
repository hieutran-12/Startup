'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Bit, Confetti } from '../art/common';
import { Crayons } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayCrayonRainbow.css',
  bodyClass: 'TeachersDayCrayonRainbow',
  product: 'teachersDay',
  texts: {
    Greeting: "Cảm Ơn Cô Giáo",
    T1: "Con Yêu Cô Nhiều Lắm",
    T2: "Lời Cảm Ơn Của Các Bé",
    T4: "Hẹn Gặp Cô",
    T5: "Lớp Học Của Bé",
    T6: "Cảm ơn cô đã yêu thương chúng con như mẹ hiền.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayCrayonRainbow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Crayons />, divider: <Confetti />, closing: <Crayons />, fall: <Bit />, placeholder: <Crayons /> }} />;
}