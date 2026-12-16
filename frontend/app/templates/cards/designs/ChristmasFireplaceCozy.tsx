'use client';
import { Fireplace, Holly, Mug, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasFireplaceCozy.css',
  bodyClass: 'ChristmasFireplaceCozy',
  product: 'christmas',
  texts: {
    Greeting: "Cozy Christmas",
    T1: "Noel Này Mình Ngồi Bên Lò Sưởi",
    T2: "Lời Thì Thầm Ấm Áp",
    T3: "Những Mùa Đông Bên Nhau",
    T4: "Hẹn Em Đêm Noel",
    T5: "Góc Nhỏ Ấm Áp",
    T6: "Có em, mùa đông nào cũng ấm như bên lò sưởi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasFireplaceCozy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Fireplace />, divider: <Holly />, closing: <Mug />, fall: <Snowflake />, placeholder: <Fireplace /> }} />;
}