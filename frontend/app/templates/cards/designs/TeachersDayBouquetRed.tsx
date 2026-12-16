'use client';
import { Bouquet, Flourish, Petal, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayBouquetRed.css',
  bodyClass: 'TeachersDayBouquetRed',
  product: 'teachersDay',
  texts: {
    Greeting: "Tri Ân Thầy Cô",
    T1: "Kính Tặng Thầy Cô Bó Hoa Tri Ân",
    T2: "Lời Cảm Ơn Từ Trái Tim",
    T4: "Lời Mời",
    T5: "Kỷ Niệm Mái Trường",
    T6: "Chúc thầy cô luôn mạnh khỏe & hạnh phúc.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayBouquetRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Bouquet />, divider: <Flourish />, closing: <Rose />, fall: <Petal />, placeholder: <Bouquet /> }} />;
}