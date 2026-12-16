'use client';
import { Daisy, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayBloomYellow.css',
  bodyClass: 'TeachersDayBloomYellow',
  product: 'teachersDay',
  texts: {
    Greeting: "Ngày Nhà Giáo Việt Nam",
    T1: "Bó Hoa Tri Ân",
    T2: "Lời Biết Ơn",
    T4: "Lời Mời",
    T5: "Ảnh Lớp",
    T6: "Biết ơn thầy cô vì tất cả.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayBloomYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Daisy />, divider: <Flourish />, closing: <Daisy />, fall: <Petal />, placeholder: <Daisy /> }} />;
}