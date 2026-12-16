'use client';
import { Corner, Flourish, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Padlock } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineLockGold.css',
  bodyClass: 'ValentineLockGold',
  product: 'valentine',
  texts: {
    Greeting: "Forever Locked",
    T1: "Khóa Chặt Trái Tim Em",
    T2: "Lời Hứa",
    T3: "Đã Cùng Nhau",
    T4: "Lời Hẹn Ngày Lễ Tình Nhân",
    T5: "Những Kỷ Niệm Đã Khóa",
    T6: "Chìa khóa ấy, anh đã ném đi rồi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineLockGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Padlock />, divider: <Flourish />, closing: <Padlock />, fall: <Heart />, corner: <Corner />, placeholder: <Padlock /> }} />;
}