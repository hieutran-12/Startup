'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bit, Confetti } from '../art/common';
import { Sparkles } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayConfettiBold.css',
  bodyClass: 'BirthdayConfettiBold',
  product: 'birthday',
  texts: {
    Greeting: "Let's Celebrate",
    T1: "Mời Bạn Đến Quẩy Sinh Nhật Cùng Mình",
    T2: "Đến Đi Mà!",
    T3: "Nhạc to, bánh ngon, bạn bè đông đủ. Chỉ thiếu mỗi bạn thôi đấy!",
    T4: "Giờ Quẩy",
    T5: "Những Khoảnh Khắc Chất",
    T6: "Cảm ơn bạn đã đến & quẩy hết mình!",
    DressNote: "Ví Dụ: Mặc Thật Nổi Bật",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayConfettiBold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Sparkles />, divider: <Confetti />, closing: <Sparkles />, fall: <Bit />, placeholder: <Sparkles /> }} />;
}