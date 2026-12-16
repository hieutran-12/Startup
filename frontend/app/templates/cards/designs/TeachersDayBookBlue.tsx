'use client';
import { type DesignProps, CardPage } from '../Card';
import { Book, Pencil } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayBookBlue.css',
  bodyClass: 'TeachersDayBookBlue',
  product: 'teachersDay',
  texts: {
    Greeting: "20 Tháng 11",
    T1: "Cảm Ơn Người Lái Đò",
    T2: "Trang Viết Tri Ân",
    T4: "Hẹn Gặp Thầy Cô",
    T5: "Những Trang Kỷ Niệm",
    T6: "Chúc thầy cô luôn mạnh khỏe & hạnh phúc.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayBookBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Book />, divider: <Pencil />, closing: <Book />, placeholder: <Book /> }} />;
}