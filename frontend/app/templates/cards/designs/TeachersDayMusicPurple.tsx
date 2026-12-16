'use client';
import { Dash, MusicStaff, Note } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayMusicPurple.css',
  bodyClass: 'TeachersDayMusicPurple',
  product: 'teachersDay',
  texts: {
    Greeting: "Thank You For The Music",
    T1: "Cảm Ơn Thầy Cô Đã Dạy Chúng Em Những Giai Điệu",
    T2: "Bản Nhạc Tri Ân",
    T4: "Lời Mời",
    T5: "Những Nốt Nhạc Kỷ Niệm",
    T6: "Mỗi giai điệu chúng em hát đều có dấu ấn của thầy cô.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayMusicPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <MusicStaff />, divider: <Dash />, closing: <Note />, fall: <Note />, placeholder: <Note /> }} />;
}