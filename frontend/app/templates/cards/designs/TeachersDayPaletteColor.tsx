'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Palette } from '../art/teachersDay';
import { Dash, Dot } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayPaletteColor.css',
  bodyClass: 'TeachersDayPaletteColor',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Thầy Cô Tô Màu Cho Tuổi Thơ Chúng Em",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Thầy Cô",
    T5: "Những Bức Tranh Kỷ Niệm",
    T6: "Cảm ơn thầy cô đã tô thêm sắc màu cho tuổi học trò.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayPaletteColor({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Palette />, divider: <Dash />, closing: <Palette />, fall: <Dot />, placeholder: <Palette /> }} />;
}