'use client';
import { BookStack, Pencil } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayBookStackColor.css',
  bodyClass: 'TeachersDayBookStackColor',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Cảm Ơn Thầy Cô Vì Từng Trang Sách",
    T2: "Lời Cảm Ơn",
    T4: "Lời Mời Gặp Mặt",
    T5: "Thư Viện Kỷ Niệm",
    T6: "Mỗi trang sách mở ra là một lời cảm ơn gửi thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayBookStackColor({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <BookStack />, divider: <Pencil />, closing: <BookStack />, placeholder: <BookStack /> }} />;
}