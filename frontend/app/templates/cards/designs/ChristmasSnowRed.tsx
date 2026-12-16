'use client';
import { PineBranch, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish, Gift } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasSnowRed.css',
  bodyClass: 'ChristmasSnowRed',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Giáng Sinh An Lành",
    T2: "Thư Gửi Em",
    T3: "Mình Đã Bên Nhau",
    T4: "Lời Hẹn Đêm Noel",
    T5: "Mùa Đông Của Chúng Mình",
    T6: "Mong năm nào mình cũng được đón Giáng Sinh cùng nhau.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasSnowRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <PineBranch />, divider: <Flourish />, closing: <Gift />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}