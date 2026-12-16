'use client';
import { type DesignProps, CardPage } from '../Card';
import { Holly, Snowflake } from '../art/christmas';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasHollyRed.css',
  bodyClass: 'ChristmasHollyRed',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Chúc Mừng Giáng Sinh, Người Thương",
    T2: "Thư Gửi Em",
    T3: "Mình Đã Bên Nhau",
    T4: "Lời Hẹn Đêm Thánh",
    T5: "Kỷ Niệm Của Mình",
    T6: "Mong mọi mùa Noel sau này đều có em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasHollyRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Holly />, divider: <Holly />, closing: <Holly />, fall: <Snowflake />, corner: <Holly />, placeholder: <Holly /> }} />;
}