'use client';
import { Pencil, Ruler, ScoreTen } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayPencilYellow.css',
  bodyClass: 'TeachersDayPencilYellow',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Những Nét Chữ Đầu Tiên Nhờ Thầy Cô",
    T2: "Lời Cảm Ơn",
    T4: "Hẹn Thầy Cô",
    T5: "Lưu Bút",
    T6: "Cảm ơn thầy cô đã cầm tay chúng em viết những nét chữ đầu đời.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayPencilYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Pencil />, divider: <Ruler />, closing: <ScoreTen />, placeholder: <Pencil /> }} />;
}