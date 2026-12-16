'use client';
import { Corner, Flourish, Lily } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayLilyWhite.css',
  bodyClass: 'WomensDayLilyWhite',
  product: 'womensDay',
  texts: {
    Greeting: "Elegance",
    T1: "Gửi Người Phụ Nữ Tinh Khôi",
    T2: "Lời Chúc",
    T4: "Lời Hẹn",
    T5: "Kỷ Niệm",
    T6: "Chúc bạn luôn thanh khiết & kiêu hãnh như đóa ly trắng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayLilyWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Lily />, divider: <Flourish />, closing: <Lily />, corner: <Corner />, placeholder: <Lily /> }} />;
}