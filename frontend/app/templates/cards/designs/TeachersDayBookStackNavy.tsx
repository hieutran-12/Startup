'use client';
import { type DesignProps, CardPage } from '../Card';
import { Corner, Flourish } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { BookStack } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayBookStackNavy.css',
  bodyClass: 'TeachersDayBookStackNavy',
  product: 'teachersDay',
  texts: {
    Greeting: "With Gratitude",
    T1: "Kính Gửi Thầy Cô Lời Tri Ân Sâu Sắc",
    T2: "Thư Tri Ân",
    T4: "Buổi Gặp Mặt",
    T5: "Những Trang Sách Cuộc Đời",
    T6: "Mỗi trang sách đời chúng em đều có thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayBookStackNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <BookStack />, divider: <Flourish />, closing: <BookStack />, corner: <Corner />, placeholder: <BookStack /> }} />;
}