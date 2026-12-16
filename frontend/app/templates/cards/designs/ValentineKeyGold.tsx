'use client';
import { Corner, Flourish, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Key } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineKeyGold.css',
  bodyClass: 'ValentineKeyGold',
  product: 'valentine',
  texts: {
    Greeting: "The Key To My Heart",
    T1: "Em Giữ Chìa Khóa Trái Tim Anh",
    T2: "Lời Hứa",
    T3: "Đã Cùng Nhau",
    T4: "Hẹn Em",
    T5: "Kỷ Niệm",
    T6: "Chiếc chìa khóa duy nhất, anh trao cho em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineKeyGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Key />, divider: <Flourish />, closing: <Key />, fall: <Heart />, corner: <Corner />, placeholder: <Key /> }} />;
}