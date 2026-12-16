'use client';
import { Dash, Heart, Popcorn } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Tickets } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineMovieTickets.css',
  bodyClass: 'ValentineMovieTickets',
  product: 'valentine',
  texts: {
    Greeting: "Movie Date",
    T1: "Hẹn Em Một Suất Phim Tối Nay",
    T2: "Lời Rủ Rê",
    T3: "Bao Bộ Phim Cùng Xem",
    T4: "Suất Chiếu Của Hai Đứa",
    T5: "Thước Phim Của Mình",
    T6: "Bộ phim hay nhất là chuyện tình của hai đứa mình.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineMovieTickets({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Tickets />, divider: <Dash />, closing: <Popcorn />, fall: <Heart />, placeholder: <Tickets /> }} />;
}