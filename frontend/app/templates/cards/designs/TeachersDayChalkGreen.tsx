'use client';
import { Apple, ChalkDoodles, Pencil } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayChalkGreen.css',
  bodyClass: 'TeachersDayChalkGreen',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Tri Ân Thầy Cô",
    T2: "Lời Cảm Ơn",
    T4: "Lời Mời Gặp Mặt",
    T5: "Kỷ Niệm Lớp Mình",
    T6: "Một ngày làm thầy, mãi mãi là thầy.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayChalkGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <ChalkDoodles />, divider: <Pencil />, closing: <Apple />, placeholder: <Apple /> }} />;
}