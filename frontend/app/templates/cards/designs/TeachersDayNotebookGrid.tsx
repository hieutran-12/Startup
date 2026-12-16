'use client';
import { Apple, Pencil, Ruler } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayNotebookGrid.css',
  bodyClass: 'TeachersDayNotebookGrid',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Cảm Ơn Thầy Cô",
    T2: "Trang Vở Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Lưu Bút",
    T6: "Mỗi trang vở đều có dấu ấn của thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayNotebookGrid({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Ruler />, divider: <Pencil />, closing: <Apple />, placeholder: <Pencil /> }} />;
}