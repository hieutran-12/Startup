'use client';
import { Holly, Reindeer, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasReindeerPlaid.css',
  bodyClass: 'ChristmasReindeerPlaid',
  product: 'christmas',
  texts: {
    Greeting: "Oh Deer!",
    T1: "Mùa Noel Ấm Áp Của Hai Đứa",
    T2: "Lời Nhắn Từ Tuần Lộc",
    T3: "Những Mùa Noel Đã Qua",
    T4: "Hẹn Em Đêm 24",
    T5: "Những Khoảnh Khắc Vui",
    T6: "Mùa đông này, để anh làm tuần lộc chở em đi khắp nơi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasReindeerPlaid({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Reindeer />, divider: <Holly />, closing: <Reindeer />, fall: <Snowflake />, placeholder: <Reindeer /> }} />;
}