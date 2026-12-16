'use client';
import { LanternCandle, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasLanternSnow.css',
  bodyClass: 'ChristmasLanternSnow',
  product: 'christmas',
  texts: {
    Greeting: "Holy Night",
    T1: "Thắp Sáng Đêm Đông Của Em",
    T2: "Lời Nguyện Ước",
    T3: "Những Đêm Đông Bên Nhau",
    T4: "Hẹn Em Đêm Thánh",
    T5: "Ánh Đèn Kỷ Niệm",
    T6: "Anh mong mình mãi là ngọn đèn ấm của nhau.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasLanternSnow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <LanternCandle />, divider: <Flourish />, closing: <LanternCandle />, fall: <Snowflake />, placeholder: <Star /> }} />;
}