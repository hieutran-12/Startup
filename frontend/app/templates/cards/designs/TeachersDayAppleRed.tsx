'use client';
import { Apple, BookStack, Pencil } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayAppleRed.css',
  bodyClass: 'TeachersDayAppleRed',
  product: 'teachersDay',
  texts: {
    Greeting: "An Apple For You",
    T1: "Một Quả Táo Nhỏ Gửi Thầy Cô",
    T2: "Lời Cảm Ơn",
    T4: "Lời Mời Gặp Mặt",
    T5: "Kỷ Niệm Lớp Mình",
    T6: "Món quà nhỏ, tấm lòng lớn gửi thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayAppleRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Apple />, divider: <Pencil />, closing: <BookStack />, placeholder: <Apple /> }} />;
}