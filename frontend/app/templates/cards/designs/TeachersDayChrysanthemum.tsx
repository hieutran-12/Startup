'use client';
import { Chrysanthemum, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayChrysanthemum.css',
  bodyClass: 'TeachersDayChrysanthemum',
  product: 'teachersDay',
  texts: {
    Greeting: "Kính Chúc Thầy Cô",
    T1: "Kính Dâng Thầy Cô Đóa Cúc Tri Ân",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Mái Trường Xưa",
    T6: "Chúc thầy cô mạnh khỏe, hạnh phúc & mãi yêu nghề.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayChrysanthemum({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Chrysanthemum />, divider: <Flourish />, closing: <Chrysanthemum />, fall: <Petal />, placeholder: <Chrysanthemum /> }} />;
}