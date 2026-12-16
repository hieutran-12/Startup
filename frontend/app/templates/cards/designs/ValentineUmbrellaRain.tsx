'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Umbrella } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineUmbrellaRain.css',
  bodyClass: 'ValentineUmbrellaRain',
  product: 'valentine',
  texts: {
    Greeting: "Rainy Day Love",
    T1: "Mưa Bao Nhiêu Cũng Có Anh Che",
    T2: "Lời Thương",
    T3: "Bao Mùa Mưa Bên Nhau",
    T4: "Hẹn Em",
    T5: "Những Ngày Mưa",
    T6: "Dù mưa hay nắng, anh vẫn che cho em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineUmbrellaRain({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Umbrella />, divider: <HeartLine />, closing: <Umbrella />, fall: <Heart />, placeholder: <Umbrella /> }} />;
}