'use client';
import { Bouquet, Bow, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayRoseBouquet.css',
  bodyClass: 'TeachersDayRoseBouquet',
  product: 'teachersDay',
  texts: {
    Greeting: "With Love & Thanks",
    T1: "Kính Tặng Thầy Cô Bó Hoa Tri Ân",
    T2: "Lời Cảm Ơn Từ Trái Tim",
    T4: "Lời Mời",
    T5: "Kỷ Niệm Mái Trường",
    T6: "Chúc thầy cô luôn mạnh khỏe & hạnh phúc.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayRoseBouquet({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Bouquet />, divider: <Flourish />, closing: <Bow />, fall: <Petal />, placeholder: <Bouquet /> }} />;
}