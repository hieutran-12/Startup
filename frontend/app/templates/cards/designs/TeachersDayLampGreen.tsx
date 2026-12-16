'use client';
import { type DesignProps, CardPage } from '../Card';
import { Book, Lamp } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import { Dot, Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayLampGreen.css',
  bodyClass: 'TeachersDayLampGreen',
  product: 'teachersDay',
  texts: {
    Greeting: "Ánh Sáng Tri Thức",
    T1: "Ngọn Đèn Thầy Cô Thắp Sáng",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Những Năm Tháng Ấy",
    T6: "Ánh đèn năm ấy vẫn soi đường chúng em hôm nay.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayLampGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Lamp />, divider: <Flourish />, closing: <Lamp />, fall: <Dot />, placeholder: <Book /> }} />;
}