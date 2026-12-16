'use client';
import { HeartLine, Petal, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayRoseBlush.css',
  bodyClass: 'VNWomensDayRoseBlush',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "For My Love",
    T1: "Gửi Em Một Đóa Hồng",
    T2: "Lời Anh Muốn Nói",
    T4: "Hẹn Hò Nhé",
    T5: "Những Ngày Có Em",
    T6: "Ngàn đóa hồng cũng không đẹp bằng nụ cười của em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayRoseBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Rose />, divider: <HeartLine />, closing: <Rose />, fall: <Petal />, placeholder: <Rose /> }} />;
}