'use client';
import { Heart, HeartLine, Teddy } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineTeddyHeart.css',
  bodyClass: 'ValentineTeddyHeart',
  product: 'valentine',
  texts: {
    Greeting: "Hug Me",
    T1: "Gửi Em Một Cái Ôm Thật Chặt",
    T2: "Lời Yêu Thương",
    T3: "Đã Yêu Nhau",
    T4: "Hẹn Hò Thôi",
    T5: "Những Cái Ôm",
    T6: "Ôm em thật chặt, hôm nay & mãi mãi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineTeddyHeart({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Teddy />, divider: <HeartLine />, closing: <Heart />, fall: <Heart />, placeholder: <Teddy /> }} />;
}