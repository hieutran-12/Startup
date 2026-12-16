'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Trophy } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayTrophyGold.css',
  bodyClass: 'TeachersDayTrophyGold',
  product: 'teachersDay',
  texts: {
    Greeting: "Best Teacher Ever",
    T1: "Thầy Cô Là Nhà Giáo Tuyệt Vời Nhất",
    T2: "Lời Vinh Danh",
    T4: "Lời Mời Gặp Mặt",
    T5: "Những Năm Tháng Học Trò",
    T6: "Danh hiệu cao quý nhất, chúng em xin dành tặng thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayTrophyGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Trophy />, divider: <Flourish />, closing: <Trophy />, fall: <Star />, corner: <Corner />, placeholder: <Trophy /> }} />;
}