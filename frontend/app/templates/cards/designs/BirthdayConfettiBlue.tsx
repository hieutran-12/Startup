'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bit, Confetti, Gift } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayConfettiBlue.css',
  bodyClass: 'BirthdayConfettiBlue',
  product: 'birthday',
  texts: {
    Greeting: "Let's Party",
    T1: "Mời Bạn Đến Quẩy Sinh Nhật Của",
    T2: "Đến Chơi Nhé!",
    T3: "Không cần quà, chỉ cần bạn đến thật đúng giờ & mang theo thật nhiều năng lượng!",
    T4: "Bữa Tiệc",
    T5: "Ảnh Vui",
    T6: "Hẹn gặp bạn, nhớ đến sớm nha!",
    DressNote: "Ví Dụ: Mặc Thoải Mái, Có Màu Xanh Càng Tốt",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayConfettiBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Confetti />, divider: <Confetti />, closing: <Gift />, fall: <Bit />, placeholder: <Gift /> }} />;
}