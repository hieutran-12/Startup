'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish, Star } from '../art/common';
import { GradCap } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayGradCapGold.css',
  bodyClass: 'TeachersDayGradCapGold',
  product: 'teachersDay',
  texts: {
    Greeting: "Class Of Gratitude",
    T1: "Tri Ân Thầy Cô Ngày Ra Trường",
    T2: "Thư Tri Ân",
    T4: "Buổi Gặp Mặt",
    T5: "Những Năm Tháng Học Trò",
    T6: "Hành trang chúng em mang theo là những bài học của thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayGradCapGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <GradCap />, divider: <Flourish />, closing: <GradCap />, fall: <Star />, placeholder: <GradCap /> }} />;
}