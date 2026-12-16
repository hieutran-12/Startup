'use client';
import { HeartLine, Petal, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayRoseGarden.css',
  bodyClass: 'WomensDayRoseGarden',
  product: 'womensDay',
  texts: {
    Greeting: "For You",
    T1: "Tặng Người Phụ Nữ Tuyệt Vời",
    T2: "Lời Chúc 8/3",
    T4: "Lời Mời",
    T5: "Kỷ Niệm",
    T6: "Chúc bạn luôn được yêu thương như những đóa hồng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayRoseGarden({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Rose />, divider: <HeartLine />, closing: <Rose />, fall: <Petal />, placeholder: <Rose /> }} />;
}