'use client';
import { Pencil, ScoreTen } from '../art/teachersDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Star } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayScoreTenRed.css',
  bodyClass: 'TeachersDayScoreTenRed',
  product: 'teachersDay',
  texts: {
    Greeting: "Điểm 10 Tặng Thầy Cô",
    T1: "Thầy Cô Xứng Đáng Điểm 10",
    T2: "Lời Cảm Ơn",
    T4: "Lời Mời Gặp Mặt",
    T5: "Kỷ Niệm Lớp Mình",
    T6: "Những bông hoa điểm 10 này xin kính tặng thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayScoreTenRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <ScoreTen />, divider: <Pencil />, closing: <ScoreTen />, fall: <Star />, placeholder: <ScoreTen /> }} />;
}