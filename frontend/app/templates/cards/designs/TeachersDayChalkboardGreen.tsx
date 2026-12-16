'use client';
import { Apple, Chalkboard, Pencil } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayChalkboardGreen.css',
  bodyClass: 'TeachersDayChalkboardGreen',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Nhớ Mãi Những Tiết Học Của Thầy Cô",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Về Lớp Cũ",
    T5: "Kỷ Niệm Lớp Mình",
    T6: "Bụi phấn rơi trên tóc thầy, chúng em nhớ mãi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayChalkboardGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Chalkboard />, divider: <Pencil />, closing: <Apple />, placeholder: <Chalkboard /> }} />;
}