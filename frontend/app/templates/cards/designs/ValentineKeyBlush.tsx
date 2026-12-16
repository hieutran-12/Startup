'use client';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Heart } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Key } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineKeyBlush.css',
  bodyClass: 'ValentineKeyBlush',
  product: 'valentine',
  texts: {
    Greeting: "Key To My Heart",
    T1: "Em Giữ Chìa Khóa Trái Tim Anh",
    T2: "Lời Hứa",
    T3: "Đã Cùng Nhau",
    T4: "Hẹn Em",
    T5: "Kỷ Niệm",
    T6: "Chìa khóa duy nhất, anh trao cho em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineKeyBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Key />, divider: <Flourish />, closing: <Key />, fall: <Heart />, placeholder: <Key /> }} />;
}