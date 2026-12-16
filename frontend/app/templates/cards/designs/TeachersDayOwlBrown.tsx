'use client';
import { Book, Owl, Pencil } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayOwlBrown.css',
  bodyClass: 'TeachersDayOwlBrown',
  product: 'teachersDay',
  texts: {
    Greeting: "Wise & Kind",
    T1: "Gửi Người Thầy Thông Thái",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Gặp Thầy Cô",
    T5: "Lớp Học Của Chúng Em",
    T6: "Cảm ơn thầy cô đã kiên nhẫn với chúng em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayOwlBrown({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Owl />, divider: <Pencil />, closing: <Book />, placeholder: <Owl /> }} />;
}