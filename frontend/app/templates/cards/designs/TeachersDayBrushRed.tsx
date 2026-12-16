'use client';
import { Brush, InkStroke, Seal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayBrushRed.css',
  bodyClass: 'TeachersDayBrushRed',
  product: 'teachersDay',
  texts: {
    Greeting: "Tôn Sư Trọng Đạo",
    T1: "Kính Dâng Thầy Cô Lòng Biết Ơn",
    T2: "Đôi Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Kỷ Niệm",
    T6: "Một chữ cũng là thầy, nửa chữ cũng là thầy.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayBrushRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Brush />, divider: <InkStroke />, closing: <Seal />, placeholder: <Seal /> }} />;
}