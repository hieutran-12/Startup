'use client';
import { type DesignProps, CardPage } from '../Card';
import { Cloud, PaperPlane } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Pencil } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayPaperPlanePink.css',
  bodyClass: 'TeachersDayPaperPlanePink',
  product: 'teachersDay',
  texts: {
    Greeting: "Thank You So Much",
    T1: "Gửi Thầy Cô Chiếc Máy Bay Giấy Yêu Thương",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Thầy Cô",
    T5: "Những Chuyến Bay Đầu Tiên",
    T6: "Cảm ơn thầy cô đã cho chúng em đôi cánh.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayPaperPlanePink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <PaperPlane />, divider: <Pencil />, closing: <Cloud />, placeholder: <PaperPlane /> }} />;
}