'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Bit, Bow, Dash } from '../art/common';
import { GiftStack } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasGiftStackGreen.css',
  bodyClass: 'ChristmasGiftStackGreen',
  product: 'christmas',
  texts: {
    Greeting: "It's Gift Time",
    T1: "Món Quà Giáng Sinh Dành Cho Em",
    T2: "Mở Quà Nhé",
    T3: "Ngày Mình Thành Đôi",
    T4: "Hẹn Em",
    T5: "Kỷ Niệm",
    T6: "Món quà đẹp nhất là được bên em mỗi ngày.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasGiftStackGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <GiftStack />, divider: <Dash />, closing: <Bow />, fall: <Bit />, placeholder: <GiftStack /> }} />;
}