'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Football } from '../art/birthday';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayFootballField.css',
  bodyClass: 'BirthdayFootballField',
  product: 'birthday',
  texts: {
    Greeting: "Game On!",
    T1: "Mời Bạn Ra Sân Mừng Sinh Nhật",
    T2: "Lệnh Triệu Tập Cầu Thủ",
    T3: "Hiệp đấu sinh nhật sắp bắt đầu! Mang theo tinh thần đồng đội để cùng ăn mừng chiến thắng nhé.",
    T4: "Giờ Bóng Lăn",
    T5: "Những Pha Bóng Đẹp",
    T6: "Cảm ơn bạn đã đá trọn trận vui này cùng mình!",
    DressNote: "Ví Dụ: Áo Đấu Đội Bóng Yêu Thích",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayFootballField({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Football />, divider: <Dash />, closing: <Football />, placeholder: <Football /> }} />;
}