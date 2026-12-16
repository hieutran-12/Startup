'use client';
import { Mitten, Snowflake, Snowman } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasSnowmanBlue.css',
  bodyClass: 'ChristmasSnowmanBlue',
  product: 'christmas',
  texts: {
    Greeting: "Let It Snow",
    T1: "Mùa Đông Ấm Áp Bên Nhau",
    T2: "Lời Nhắn Mùa Tuyết",
    T3: "Bao Mùa Đông Đã Qua",
    T4: "Cùng Ra Phố Đêm Noel",
    T5: "Những Ngày Lạnh Mà Ấm",
    T6: "Trời có lạnh đến đâu, có em là đủ ấm.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasSnowmanBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Snowman />, divider: <Flourish />, closing: <Mitten />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}