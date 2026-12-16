'use client';
import { Gerbera, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayGerberaPink.css',
  bodyClass: 'VNWomensDayGerberaPink',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Hello Cutie",
    T1: "Gửi Cô Gái Đáng Yêu Của Anh",
    T2: "Lời Nhắn Ngọt Ngào",
    T4: "Hẹn Em Đi Chơi",
    T5: "Những Ngày Vui",
    T6: "Chúc em mỗi ngày đều vui như hôm nay.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayGerberaPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Gerbera />, divider: <Leaves />, closing: <Gerbera />, fall: <Petal />, placeholder: <Gerbera /> }} />;
}