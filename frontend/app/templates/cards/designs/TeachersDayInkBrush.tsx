'use client';
import { Brush, InkStroke, Seal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayInkBrush.css',
  bodyClass: 'TeachersDayInkBrush',
  product: 'teachersDay',
  texts: {
    Greeting: "Tôn Sư Trọng Đạo",
    T1: "Tri Ân Thầy Cô",
    T2: "Đôi Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Kỷ Niệm",
    T6: "Uống nước nhớ nguồn, học trò nhớ ơn thầy.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayInkBrush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Brush />, divider: <InkStroke />, closing: <Seal />, placeholder: <Seal /> }} />;
}