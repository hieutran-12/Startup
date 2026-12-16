'use client';
import { type DesignProps, CardPage } from '../Card';
import { Microscope } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayMicroscopeNight.css',
  bodyClass: 'TeachersDayMicroscopeNight',
  product: 'teachersDay',
  texts: {
    Greeting: "Keep Exploring",
    T1: "Cảm Ơn Thầy Cô Đã Dạy Chúng Em Khám Phá",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Phòng Thí Nghiệm Kỷ Niệm",
    T6: "Mỗi khám phá của chúng em đều có dấu ấn thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayMicroscopeNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Microscope />, divider: <Dash />, closing: <Microscope />, fall: <Star />, placeholder: <Microscope /> }} />;
}