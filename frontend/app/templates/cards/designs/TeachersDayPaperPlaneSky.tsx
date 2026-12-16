'use client';
import { type DesignProps, CardPage } from '../Card';
import { Cloud, PaperPlane } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Pencil } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayPaperPlaneSky.css',
  bodyClass: 'TeachersDayPaperPlaneSky',
  product: 'teachersDay',
  texts: {
    Greeting: "Thank You, Teacher",
    T1: "Thầy Cô Chắp Cánh Ước Mơ",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Thầy Cô",
    T5: "Những Chuyến Bay Đầu Tiên",
    T6: "Cảm ơn thầy cô đã cho chúng em đôi cánh.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayPaperPlaneSky({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <PaperPlane />, divider: <Pencil />, closing: <Cloud />, placeholder: <PaperPlane /> }} />;
}