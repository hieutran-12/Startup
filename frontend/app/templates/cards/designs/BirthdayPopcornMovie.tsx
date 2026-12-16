'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Dash, Popcorn, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayPopcornMovie.css',
  bodyClass: 'BirthdayPopcornMovie',
  product: 'birthday',
  texts: {
    Greeting: "Movie Night",
    T1: "Mời Bạn Đến Đêm Chiếu Phim Sinh Nhật",
    T2: "Vé Mời Xem Phim",
    T3: "Bỏng ngô đã nổ, đèn sắp tắt. Đến cùng mình xem phim, ăn vặt & mừng tuổi mới nhé!",
    T4: "Suất Chiếu Đặc Biệt",
    T5: "Hậu Trường",
    T6: "Cảm ơn bạn đã đến, phần kết hay nhất là có bạn!",
    DressNote: "Ví Dụ: Đồ Ngủ Thoải Mái, Mang Theo Chăn",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayPopcornMovie({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Popcorn />, divider: <Dash />, closing: <Popcorn />, fall: <Star />, placeholder: <Popcorn /> }} />;
}