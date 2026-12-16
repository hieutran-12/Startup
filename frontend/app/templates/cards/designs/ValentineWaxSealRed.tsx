'use client';
import { Envelope, Flourish, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { WaxSeal } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineWaxSealRed.css',
  bodyClass: 'ValentineWaxSealRed',
  product: 'valentine',
  texts: {
    Greeting: "Sealed With Love",
    T1: "Lá Thư Niêm Phong Gửi Em",
    T2: "Thư Tình",
    T3: "Những Năm Tháng Bên Nhau",
    T4: "Hẹn Em",
    T5: "Những Trang Kỷ Niệm",
    T6: "Trái tim anh, đã niêm phong chỉ dành cho em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineWaxSealRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <WaxSeal />, divider: <Flourish />, closing: <Envelope />, fall: <Heart />, placeholder: <WaxSeal /> }} />;
}