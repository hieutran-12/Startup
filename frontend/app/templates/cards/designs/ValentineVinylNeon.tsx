'use client';
import { MusicStaff, Note, Vinyl } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineVinylNeon.css',
  bodyClass: 'ValentineVinylNeon',
  product: 'valentine',
  texts: {
    Greeting: "Our Playlist",
    T1: "Bản Nhạc Của Hai Đứa Mình",
    T2: "Lời Bài Hát Cho Em",
    T3: "Đã Cùng Nhau Hát",
    T4: "Hẹn Em Đêm Nhạc",
    T5: "Những Giai Điệu",
    T6: "Em là giai điệu anh muốn nghe mãi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineVinylNeon({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Vinyl />, divider: <MusicStaff />, closing: <Vinyl />, fall: <Note />, placeholder: <Vinyl /> }} />;
}