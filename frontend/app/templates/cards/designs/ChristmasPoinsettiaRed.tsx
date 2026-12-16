'use client';
import { Corner, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Poinsettia } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPoinsettiaRed.css',
  bodyClass: 'ChristmasPoinsettiaRed',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Đóa Trạng Nguyên Cho Em",
    T2: "Lời Chúc Mùa Lễ Hội",
    T3: "Mình Đã Bên Nhau",
    T4: "Lời Hẹn Đêm Noel",
    T5: "Mùa Lễ Hội Của Mình",
    T6: "Chúc em một mùa Giáng Sinh rực rỡ như hoa trạng nguyên.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPoinsettiaRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Poinsettia />, divider: <Flourish />, closing: <Poinsettia />, fall: <Petal />, corner: <Corner />, placeholder: <Poinsettia /> }} />;
}