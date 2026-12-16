'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import { School } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDaySchoolBlue.css',
  bodyClass: 'TeachersDaySchoolBlue',
  product: 'teachersDay',
  texts: {
    Greeting: "Mái Trường Mến Yêu",
    T1: "Nhớ Mái Trường, Nhớ Thầy Cô",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Về Trường Cũ",
    T5: "Những Năm Tháng Học Trò",
    T6: "Mái trường là nhà, thầy cô là cha mẹ thứ hai.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDaySchoolBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <School />, divider: <Leaves />, closing: <School />, fall: <Petal />, placeholder: <School /> }} />;
}