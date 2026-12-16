'use client';
import { Corner, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Ring } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineRingBlush.css',
  bodyClass: 'ValentineRingBlush',
  product: 'valentine',
  texts: {
    Greeting: "Will You Marry Me?",
    T1: "Em Đồng Ý Lấy Anh Nhé?",
    T2: "Lời Cầu Hôn",
    T3: "Hành Trình Đã Qua",
    T4: "Hẹn Em Đêm Ấy",
    T5: "Chặng Đường Của Mình",
    T6: "Cùng anh đi hết quãng đời còn lại nhé.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineRingBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Ring />, divider: <Flourish />, closing: <Ring />, fall: <Petal />, corner: <Corner />, placeholder: <Ring /> }} />;
}