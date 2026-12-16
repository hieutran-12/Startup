'use client';
import { Backpack, Pencil } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Star } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayBackpackBlue.css',
  bodyClass: 'TeachersDayBackpackBlue',
  product: 'teachersDay',
  texts: {
    Greeting: "Thank You, Teacher",
    T1: "Cảm Ơn Thầy Cô Đã Đồng Hành Cùng Chúng Em",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Thầy Cô",
    T5: "Những Ngày Đến Trường",
    T6: "Mỗi ngày đến trường đều vui vì có thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayBackpackBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Backpack />, divider: <Pencil />, closing: <Backpack />, fall: <Star />, placeholder: <Backpack /> }} />;
}