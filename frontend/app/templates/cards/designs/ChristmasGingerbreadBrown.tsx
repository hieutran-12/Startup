'use client';
import { Gingerbread, Holly, Mug, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasGingerbreadBrown.css',
  bodyClass: 'ChristmasGingerbreadBrown',
  product: 'christmas',
  texts: {
    Greeting: "Sweet Holidays",
    T1: "Một Mùa Noel Thơm Mùi Bánh Gừng",
    T2: "Gửi Người Ấm Áp Nhất",
    T3: "Những Ngày Ngọt Ngào",
    T4: "Cùng Nướng Bánh Đêm Noel",
    T5: "Góc Bếp Của Hai Đứa",
    T6: "Cảm ơn em đã làm mùa đông của anh thơm ngọt như bánh gừng.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasGingerbreadBrown({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Gingerbread />, divider: <Holly />, closing: <Mug />, fall: <Snowflake />, placeholder: <Gingerbread /> }} />;
}