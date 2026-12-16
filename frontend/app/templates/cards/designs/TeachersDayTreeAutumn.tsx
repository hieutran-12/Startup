'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import { Tree } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayTreeAutumn.css',
  bodyClass: 'TeachersDayTreeAutumn',
  product: 'teachersDay',
  texts: {
    Greeting: "Trồng Người",
    T1: "Mười Năm Trồng Cây, Trăm Năm Trồng Người",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Những Mùa Cây Lớn",
    T6: "Chúng em lớn lên từ sự vun trồng của thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayTreeAutumn({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Tree />, divider: <Leaves />, closing: <Tree />, fall: <Petal />, placeholder: <Tree /> }} />;
}