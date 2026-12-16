'use client';
import { Flourish, Petal, Teacup } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayTeacupMint.css',
  bodyClass: 'WomensDayTeacupMint',
  product: 'womensDay',
  texts: {
    Greeting: "Tea For Two",
    T1: "Mời Bạn Một Buổi Trà Chiều",
    T2: "Lời Chúc",
    T4: "Hẹn Bạn Uống Trà",
    T5: "Những Buổi Chiều Bình Yên",
    T6: "Chúc bạn luôn có những phút giây thư thái.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayTeacupMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Teacup />, divider: <Flourish />, closing: <Teacup />, fall: <Petal />, placeholder: <Teacup /> }} />;
}