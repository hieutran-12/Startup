'use client';
import { FlameTree, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayFlameTree.css',
  bodyClass: 'TeachersDayFlameTree',
  product: 'teachersDay',
  texts: {
    Greeting: "Mùa Phượng Vĩ",
    T1: "Nhớ Mùa Phượng Nở, Nhớ Thầy Cô",
    T2: "Lời Tri Ân",
    T4: "Hẹn Về Trường Cũ",
    T5: "Những Năm Tháng Học Trò",
    T6: "Mỗi mùa phượng nở lại nhớ thầy cô da diết.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayFlameTree({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <FlameTree />, divider: <Leaves />, closing: <FlameTree />, fall: <Petal />, placeholder: <FlameTree /> }} />;
}