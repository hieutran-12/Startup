'use client';
import { type DesignProps, CardPage } from '../Card';
import { Compass, Ruler } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayCompassGreen.css',
  bodyClass: 'TeachersDayCompassGreen',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Thầy Cô Vẽ Nên Con Đường Của Chúng Em",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Những Bài Học Đáng Nhớ",
    T6: "Cảm ơn thầy cô đã giúp chúng em định hướng tương lai.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayCompassGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Compass />, divider: <Ruler />, closing: <Compass />, placeholder: <Compass /> }} />;
}