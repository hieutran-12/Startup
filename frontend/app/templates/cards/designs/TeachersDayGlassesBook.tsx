'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Glasses } from '../art/teachersDay';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayGlassesBook.css',
  bodyClass: 'TeachersDayGlassesBook',
  product: 'teachersDay',
  texts: {
    Greeting: "With Respect",
    T1: "Kính Gửi Thầy Cô Uyên Bác",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Những Trang Sách",
    T6: "Cảm ơn thầy cô đã cho chúng em nhìn thế giới rõ hơn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayGlassesBook({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Glasses />, divider: <Dash />, closing: <Glasses />, placeholder: <Glasses /> }} />;
}