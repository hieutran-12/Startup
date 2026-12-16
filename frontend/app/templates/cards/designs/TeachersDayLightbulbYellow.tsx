'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Lightbulb } from '../art/teachersDay';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayLightbulbYellow.css',
  bodyClass: 'TeachersDayLightbulbYellow',
  product: 'teachersDay',
  texts: {
    Greeting: "Bright Ideas",
    T1: "Cảm Ơn Thầy Cô Đã Thắp Sáng Trí Tuệ",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Những Ý Tưởng Đầu Tiên",
    T6: "Mỗi ý tưởng của chúng em đều bắt đầu từ thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayLightbulbYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Lightbulb />, divider: <Dash />, closing: <Lightbulb />, placeholder: <Lightbulb /> }} />;
}