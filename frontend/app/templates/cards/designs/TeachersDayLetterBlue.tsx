'use client';
import { type DesignProps, CardPage } from '../Card';
import { Envelope, Flourish } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayLetterBlue.css',
  bodyClass: 'TeachersDayLetterBlue',
  product: 'teachersDay',
  texts: {
    Greeting: "Kính Gửi Thầy Cô",
    T1: "Lá Thư Học Trò Gửi Thầy Cô",
    T2: "Thư Tay",
    T4: "Lời Mời",
    T5: "Ngày Ấy",
    T6: "Nét chữ học trò, gửi trọn lòng biết ơn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayLetterBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="envelope" art={{ hero: <Envelope />, divider: <Flourish />, closing: <Envelope />, placeholder: <Envelope /> }} />;
}