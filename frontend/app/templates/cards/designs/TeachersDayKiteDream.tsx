'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Pencil } from '../art/teachersDay';
import type { CardMeta } from '../kit';
import { Kite } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayKiteDream.css',
  bodyClass: 'TeachersDayKiteDream',
  product: 'teachersDay',
  texts: {
    Greeting: "Fly High",
    T1: "Thầy Cô Nâng Cánh Ước Mơ",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Thầy Cô",
    T5: "Những Ước Mơ Đầu Đời",
    T6: "Cảm ơn thầy cô đã cho chúng em bầu trời để bay.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayKiteDream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Kite />, divider: <Pencil />, closing: <Kite />, placeholder: <Kite /> }} />;
}