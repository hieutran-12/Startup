'use client';
import { Constellation, HoiAnLanterns, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetHoiAnNight.css',
  bodyClass: 'TetHoiAnNight',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Đêm Xuân",
    T1: "Phố Lên Đèn, Xuân Về Rộn Rã",
    T2: "Lời Chúc Đêm Xuân",
    T4: "Hẹn Dạo Phố Xuân",
    T5: "Đêm Hoa Đăng",
    T6: "Chúc năm mới lung linh như những ngọn đèn phố cổ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetHoiAnNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <HoiAnLanterns />, divider: <Constellation />, closing: <HoiAnLanterns />, fall: <Star />, placeholder: <HoiAnLanterns /> }} />;
}