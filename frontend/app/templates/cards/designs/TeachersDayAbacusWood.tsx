'use client';
import { Abacus, Apple, Pencil } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Bit } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayAbacusWood.css',
  bodyClass: 'TeachersDayAbacusWood',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Biết Ơn Thầy Cô Không Đếm Xuể",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Thầy Cô",
    T5: "Lớp Học Vui Vẻ",
    T6: "Công ơn thầy cô, chúng em mãi khắc ghi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayAbacusWood({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Abacus />, divider: <Pencil />, closing: <Apple />, fall: <Bit />, placeholder: <Abacus /> }} />;
}