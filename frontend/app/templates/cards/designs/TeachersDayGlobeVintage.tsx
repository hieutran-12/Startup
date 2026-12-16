'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Globe } from '../art/teachersDay';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayGlobeVintage.css',
  bodyClass: 'TeachersDayGlobeVintage',
  product: 'teachersDay',
  texts: {
    Greeting: "Vòng Quanh Thế Giới",
    T1: "Thầy Cô Mở Ra Cả Thế Giới Cho Chúng Em",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Những Chân Trời Mới",
    T6: "Cảm ơn thầy cô đã cho chúng em thấy thế giới rộng lớn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayGlobeVintage({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Globe />, divider: <Flourish />, closing: <Globe />, placeholder: <Globe /> }} />;
}