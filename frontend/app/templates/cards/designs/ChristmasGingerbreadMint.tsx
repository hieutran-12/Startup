'use client';
import { Gingerbread, Holly, Mug, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasGingerbreadMint.css',
  bodyClass: 'ChristmasGingerbreadMint',
  product: 'christmas',
  texts: {
    Greeting: "Sweet Holidays",
    T1: "Mùa Noel Ngọt Như Bánh Gừng",
    T2: "Lời Nhắn Ngọt Ngào",
    T3: "Những Ngày Ngọt Ngào",
    T4: "Hẹn Em Nướng Bánh",
    T5: "Góc Bếp Của Hai Đứa",
    T6: "Cảm ơn em đã làm mùa đông của anh thơm ngọt.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasGingerbreadMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Gingerbread />, divider: <Holly />, closing: <Mug />, fall: <Snowflake />, placeholder: <Gingerbread /> }} />;
}