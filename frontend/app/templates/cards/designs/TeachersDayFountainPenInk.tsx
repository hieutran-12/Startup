'use client';
import { Book, FountainPen } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayFountainPenInk.css',
  bodyClass: 'TeachersDayFountainPenInk',
  product: 'teachersDay',
  texts: {
    Greeting: "Mực Tím Tri Ân",
    T1: "Kính Gửi Thầy Cô",
    T2: "Thư Viết Tay",
    T4: "Lời Mời",
    T5: "Trang Vở Học Trò",
    T6: "Những nét chữ hôm nay là nhờ thầy cô ngày ấy.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayFountainPenInk({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <FountainPen />, divider: <Flourish />, closing: <FountainPen />, placeholder: <Book /> }} />;
}