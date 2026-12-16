'use client';
import { Corner, Flourish, Lotus, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayLotusCream.css',
  bodyClass: 'TeachersDayLotusCream',
  product: 'teachersDay',
  texts: {
    Greeting: "Kính Chúc Thầy Cô",
    T1: "Ngát Hương Tri Ân Thầy Cô",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Mái Trường Xưa",
    T6: "Như hoa sen ngát hương, công ơn thầy cô mãi thơm.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayLotusCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Lotus />, divider: <Flourish />, closing: <Lotus />, fall: <Petal />, corner: <Corner />, placeholder: <Lotus /> }} />;
}