'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import { Tree } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayTreeGreen.css',
  bodyClass: 'TeachersDayTreeGreen',
  product: 'teachersDay',
  texts: {
    Greeting: "Trăm Năm Trồng Người",
    T1: "Vì Lợi Ích Trăm Năm Trồng Người",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Những Mùa Cây Lớn",
    T6: "Cây xanh hôm nay là nhờ thầy cô vun trồng ngày ấy.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayTreeGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Tree />, divider: <Leaves />, closing: <Tree />, fall: <Petal />, placeholder: <Tree /> }} />;
}