'use client';
import { type DesignProps, CardPage } from '../Card';
import { BookStack, Owl } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import { Flourish, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayOwlNight.css',
  bodyClass: 'TeachersDayOwlNight',
  product: 'teachersDay',
  texts: {
    Greeting: "Wisdom",
    T1: "Thầy Cô Là Người Dẫn Lối Tri Thức",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Những Đêm Ôn Bài",
    T6: "Cảm ơn thầy cô đã soi đường cho chúng em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayOwlNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Owl />, divider: <Flourish />, closing: <BookStack />, fall: <Star />, placeholder: <Owl /> }} />;
}