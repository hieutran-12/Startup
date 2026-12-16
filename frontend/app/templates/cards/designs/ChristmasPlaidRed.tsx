'use client';
import { Holly, Mug, PineBranch, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPlaidRed.css',
  bodyClass: 'ChristmasPlaidRed',
  product: 'christmas',
  texts: {
    Greeting: "Cozy Christmas",
    T1: "Một Mùa Noel Thật Ấm",
    T2: "Lời Thì Thầm Bên Lò Sưởi",
    T3: "Những Mùa Đông Đã Qua",
    T4: "Hẹn Em Một Cốc Cacao",
    T5: "Góc Nhỏ Ấm Áp",
    T6: "Cùng anh đón thêm thật nhiều mùa đông ấm áp nhé.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPlaidRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <PineBranch />, divider: <Holly />, closing: <Mug />, fall: <Snowflake />, placeholder: <Mug /> }} />;
}