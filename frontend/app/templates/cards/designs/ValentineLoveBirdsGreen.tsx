'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import { LoveBirds } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineLoveBirdsGreen.css',
  bodyClass: 'ValentineLoveBirdsGreen',
  product: 'valentine',
  texts: {
    Greeting: "Lovebirds",
    T1: "Đôi Chim Nhỏ Chung Một Cành",
    T2: "Lời Thương",
    T3: "Đã Chung Đôi",
    T4: "Hẹn Em",
    T5: "Tổ Ấm Nhỏ",
    T6: "Mình mãi là đôi chim nhỏ chung một cành nhé.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineLoveBirdsGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <LoveBirds />, divider: <Leaves />, closing: <LoveBirds />, fall: <Petal />, placeholder: <LoveBirds /> }} />;
}