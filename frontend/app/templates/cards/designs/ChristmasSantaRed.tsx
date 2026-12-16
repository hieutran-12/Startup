'use client';
import { Bells, GiftStack, Holly, SantaHat, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasSantaRed.css',
  bodyClass: 'ChristmasSantaRed',
  product: 'christmas',
  texts: {
    Greeting: "Ho Ho Ho!",
    T1: "Ông Già Noel Gửi Lời Yêu Đến Em",
    T2: "Thư Từ Ông Già Noel",
    T3: "Bên Nhau Từ Ngày Ấy",
    T4: "Hẹn Em Đêm 24",
    T5: "Những Mùa Noel Của Mình",
    T6: "Điều ước Giáng Sinh của anh chỉ có em thôi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasSantaRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Bells />, divider: <Holly />, closing: <SantaHat />, fall: <Snowflake />, placeholder: <GiftStack /> }} />;
}