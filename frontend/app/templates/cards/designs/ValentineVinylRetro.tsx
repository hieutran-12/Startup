'use client';
import { Heart, HeartLine, Note, Vinyl } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineVinylRetro.css',
  bodyClass: 'ValentineVinylRetro',
  product: 'valentine',
  texts: {
    Greeting: "Our Song",
    T1: "Bài Hát Của Hai Đứa Mình",
    T2: "Lời Bài Hát Anh Viết",
    T3: "Đã Cùng Nhau Hát",
    T4: "Hẹn Em Đêm Nhạc",
    T5: "Những Giai Điệu Cũ",
    T6: "Em là bản tình ca anh muốn nghe mãi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineVinylRetro({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Vinyl />, divider: <HeartLine />, closing: <Heart />, fall: <Note />, placeholder: <Vinyl /> }} />;
}