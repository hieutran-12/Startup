'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Globe } from '../art/teachersDay';
import { PaperPlane } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayGlobeBlue.css',
  bodyClass: 'TeachersDayGlobeBlue',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Thầy Cô Mở Ra Cả Thế Giới",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Kỷ Niệm Lớp Mình",
    T6: "Cảm ơn thầy cô đã cho chúng em thấy thế giới rộng lớn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayGlobeBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Globe />, divider: <PaperPlane />, closing: <Globe />, placeholder: <Globe /> }} />;
}