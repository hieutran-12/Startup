'use client';
import { Mitten, PineBranch, Snowflake, Snowman } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasMittenKnit.css',
  bodyClass: 'ChristmasMittenKnit',
  product: 'christmas',
  texts: {
    Greeting: "Warm Wishes",
    T1: "Nắm Tay Nhau Qua Mùa Đông",
    T2: "Lời Nhắn Ấm Áp",
    T3: "Bao Mùa Đông Nắm Tay",
    T4: "Hẹn Em Đi Dạo Phố",
    T5: "Những Mùa Đông Có Em",
    T6: "Tay em lạnh thì để anh nắm nhé.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasMittenKnit({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Mitten />, divider: <PineBranch />, closing: <Snowman />, fall: <Snowflake />, placeholder: <Mitten /> }} />;
}