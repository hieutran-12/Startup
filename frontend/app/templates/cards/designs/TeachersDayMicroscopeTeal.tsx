'use client';
import { type DesignProps, CardPage } from '../Card';
import { Microscope } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayMicroscopeTeal.css',
  bodyClass: 'TeachersDayMicroscopeTeal',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Cảm Ơn Thầy Cô Đã Thắp Lửa Khám Phá",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Phòng Thí Nghiệm Kỷ Niệm",
    T6: "Cảm ơn thầy cô đã dạy chúng em biết tò mò & khám phá.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayMicroscopeTeal({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Microscope />, divider: <Dash />, closing: <Microscope />, placeholder: <Microscope /> }} />;
}