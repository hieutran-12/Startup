'use client';
import { Holly, Reindeer, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasReindeerCream.css',
  bodyClass: 'ChristmasReindeerCream',
  product: 'christmas',
  texts: {
    Greeting: "Oh Deer!",
    T1: "Giáng Sinh Này Có Anh & Em",
    T2: "Lời Nhắn Từ Bắc Cực",
    T3: "Những Mùa Đông Bên Nhau",
    T4: "Hẹn Em Đêm Noel",
    T5: "Album Mùa Đông",
    T6: "Như tuần lộc với ông già Noel, anh luôn ở bên em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasReindeerCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Reindeer />, divider: <Holly />, closing: <Reindeer />, fall: <Snowflake />, placeholder: <Reindeer /> }} />;
}