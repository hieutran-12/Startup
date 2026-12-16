'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Ring } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineRingNoir.css',
  bodyClass: 'ValentineRingNoir',
  product: 'valentine',
  texts: {
    Greeting: "Will You?",
    T1: "Làm Vợ Anh Nhé?",
    T2: "Lời Cầu Hôn",
    T3: "Hành Trình Đã Qua",
    T4: "Hẹn Em Đêm Ấy",
    T5: "Chặng Đường Của Mình",
    T6: "Anh muốn cùng em đi hết cuộc đời này.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineRingNoir({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Ring />, divider: <Flourish />, closing: <Ring />, fall: <Star />, corner: <Corner />, placeholder: <Ring /> }} />;
}