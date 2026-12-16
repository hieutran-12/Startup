'use client';
import { Corner, Flourish, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { CupidArrow } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCupidGold.css',
  bodyClass: 'ValentineCupidGold',
  product: 'valentine',
  texts: {
    Greeting: "Struck By Love",
    T1: "Trúng Tiếng Sét Ái Tình",
    T2: "Lời Thú Nhận",
    T3: "Từ Lúc Trúng Tên",
    T4: "Hẹn Em",
    T5: "Những Khoảnh Khắc",
    T6: "Mũi tên ấy đã đưa anh đến bên em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCupidGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <CupidArrow />, divider: <Flourish />, closing: <CupidArrow />, fall: <Heart />, corner: <Corner />, placeholder: <Heart /> }} />;
}