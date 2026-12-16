'use client';
import { Flourish, Lotus, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayLotusPink.css',
  bodyClass: 'TeachersDayLotusPink',
  product: 'teachersDay',
  texts: {
    Greeting: "Tri Ân Thầy Cô",
    T1: "Ngát Hương Sen, Ngát Tình Thầy Trò",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Thước Phim Kỷ Niệm",
    T6: "Công ơn thầy cô ngát hương như đóa sen hồng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayLotusPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Lotus />, divider: <Flourish />, closing: <Lotus />, fall: <Petal />, placeholder: <Lotus /> }} />;
}