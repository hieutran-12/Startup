'use client';
import { Leaves, LilyOfValley, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayLilyValleyMint.css',
  bodyClass: 'WomensDayLilyValleyMint',
  product: 'womensDay',
  texts: {
    Greeting: "Return Of Happiness",
    T1: "Chúc Hạnh Phúc Luôn Tìm Về Bên Bạn",
    T2: "Lời Chúc",
    T4: "Lời Mời",
    T5: "Những Khoảnh Khắc Hạnh Phúc",
    T6: "Như hoa linh lan, chúc hạnh phúc luôn tìm về bên bạn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayLilyValleyMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <LilyOfValley />, divider: <Leaves />, closing: <LilyOfValley />, fall: <Petal />, placeholder: <LilyOfValley /> }} />;
}