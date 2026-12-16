'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { GradCap } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayGradCapNavy.css',
  bodyClass: 'TeachersDayGradCapNavy',
  product: 'teachersDay',
  texts: {
    Greeting: "With Gratitude",
    T1: "Tri Ân Người Thầy",
    T2: "Thư Tri Ân",
    T4: "Buổi Gặp Mặt",
    T5: "Những Năm Tháng Học Trò",
    T6: "Một chữ cũng là thầy, nửa chữ cũng là thầy.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayGradCapNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <GradCap />, divider: <Flourish />, closing: <GradCap />, fall: <Star />, corner: <Corner />, placeholder: <GradCap /> }} />;
}