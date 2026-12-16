'use client';
import { PineBranch, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { PineHills, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPineGreen.css',
  bodyClass: 'ChristmasPineGreen',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Một Mùa Đông Ấm Áp",
    T2: "Viết Cho Em",
    T3: "Những Ngày Có Nhau",
    T4: "Hẹn Em Đêm Giáng Sinh",
    T5: "Kỷ Niệm",
    T6: "Chúc em an lành, ấm áp & luôn mỉm cười.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPineGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <PineHills />, divider: <PineBranch />, closing: <Star />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}