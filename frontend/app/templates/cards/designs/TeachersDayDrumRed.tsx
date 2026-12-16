'use client';
import { type DesignProps, CardPage } from '../Card';
import { Corner, Flourish } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Drum } from '../art/teachersDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayDrumRed.css',
  bodyClass: 'TeachersDayDrumRed',
  product: 'teachersDay',
  texts: {
    Greeting: "Tiếng Trống Trường",
    T1: "Tiếng Trống Trường Ngày Ấy",
    T2: "Lời Tri Ân",
    T4: "Hẹn Về Thăm Trường",
    T5: "Những Năm Tháng Học Trò",
    T6: "Mỗi tiếng trống trường vang lên lại nhớ thầy cô da diết.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayDrumRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Drum />, divider: <Flourish />, closing: <Drum />, corner: <Corner />, placeholder: <Drum /> }} />;
}