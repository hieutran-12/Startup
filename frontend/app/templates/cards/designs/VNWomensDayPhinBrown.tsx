'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Phin } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayPhinBrown.css',
  bodyClass: 'VNWomensDayPhinBrown',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Cà Phê Không?",
    T1: "Hẹn Em Một Ly Cà Phê Sữa Đá",
    T2: "Lời Nhắn",
    T4: "Hẹn Em Ở Quán Quen",
    T5: "Những Buổi Sáng Bên Nhau",
    T6: "Sáng nào có em & một ly cà phê là đủ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayPhinBrown({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Phin />, divider: <Dash />, closing: <Phin />, placeholder: <Phin /> }} />;
}