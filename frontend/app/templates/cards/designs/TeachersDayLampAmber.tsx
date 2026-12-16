'use client';
import { type DesignProps, CardPage } from '../Card';
import { Book, Lamp } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import { Dot, Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayLampAmber.css',
  bodyClass: 'TeachersDayLampAmber',
  product: 'teachersDay',
  texts: {
    Greeting: "Ngọn Đèn Soi Đường",
    T1: "Thầy Cô Là Ngọn Đèn Soi Đường",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Những Năm Tháng Ấy",
    T6: "Ánh sáng thầy cô thắp lên vẫn soi bước chúng em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayLampAmber({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Lamp />, divider: <Flourish />, closing: <Lamp />, fall: <Dot />, placeholder: <Book /> }} />;
}