'use client';
import { Flourish, MusicStaff, Note } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayMusicGold.css',
  bodyClass: 'TeachersDayMusicGold',
  product: 'teachersDay',
  texts: {
    Greeting: "Maestro",
    T1: "Kính Gửi Người Thầy Của Những Giai Điệu",
    T2: "Bản Nhạc Tri Ân",
    T4: "Lời Mời",
    T5: "Những Nốt Nhạc Kỷ Niệm",
    T6: "Mỗi giai điệu chúng em cất lên đều có thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayMusicGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <MusicStaff />, divider: <Flourish />, closing: <Note />, fall: <Note />, placeholder: <Note /> }} />;
}