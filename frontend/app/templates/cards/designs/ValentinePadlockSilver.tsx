'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Heart } from '../art/common';
import { Padlock } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentinePadlockSilver.css',
  bodyClass: 'ValentinePadlockSilver',
  product: 'valentine',
  texts: {
    Greeting: "Locked In Love",
    T1: "Trái Tim Anh Đã Khóa Bằng Tên Em",
    T2: "Lời Hứa",
    T3: "Đã Cùng Nhau",
    T4: "Hẹn Em",
    T5: "Những Kỷ Niệm",
    T6: "Chìa khóa trái tim anh, chỉ em giữ.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentinePadlockSilver({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Padlock />, divider: <Dash />, closing: <Padlock />, fall: <Heart />, placeholder: <Padlock /> }} />;
}