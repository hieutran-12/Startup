'use client';
import { HeartLine, Petal, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayRoseRed.css',
  bodyClass: 'VNWomensDayRoseRed',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Anh Yêu Em",
    T1: "Gửi Em, Người Anh Yêu Nhất",
    T2: "Lời Từ Trái Tim",
    T4: "Hẹn Em Bữa Tối",
    T5: "Những Ngày Có Em",
    T6: "Ngàn đóa hồng cũng không bằng một nụ cười của em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayRoseRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Rose />, divider: <HeartLine />, closing: <Rose />, fall: <Petal />, placeholder: <Rose /> }} />;
}