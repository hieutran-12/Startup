'use client';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Petal } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Poinsettia } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPoinsettiaNoir.css',
  bodyClass: 'ChristmasPoinsettiaNoir',
  product: 'christmas',
  texts: {
    Greeting: "Noël",
    T1: "Giáng Sinh Rực Rỡ Bên Em",
    T2: "Lời Chúc",
    T3: "Những Mùa Lễ Hội",
    T4: "Hẹn Em",
    T5: "Kỷ Niệm",
    T6: "Em rực rỡ như đóa trạng nguyên đêm Noel.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPoinsettiaNoir({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Poinsettia />, divider: <Flourish />, closing: <Poinsettia />, fall: <Petal />, placeholder: <Poinsettia /> }} />;
}