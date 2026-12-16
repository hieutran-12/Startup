'use client';
import { type DesignProps, CardPage } from '../Card';
import { Book, School } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDaySchoolGreen.css',
  bodyClass: 'TeachersDaySchoolGreen',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Nhớ Mái Trường, Nhớ Thầy Cô",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Về Trường Cũ",
    T5: "Những Năm Tháng Học Trò",
    T6: "Mái trường là nhà, thầy cô là cha mẹ thứ hai.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDaySchoolGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <School />, divider: <Leaves />, closing: <Book />, fall: <Petal />, placeholder: <School /> }} />;
}