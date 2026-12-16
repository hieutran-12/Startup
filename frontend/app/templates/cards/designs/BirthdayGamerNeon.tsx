'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bit, Dash } from '../art/common';
import { Gamepad } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayGamerNeon.css',
  bodyClass: 'BirthdayGamerNeon',
  product: 'birthday',
  texts: {
    Greeting: "Level Up!",
    T1: "Mời Bạn Đến Mừng Sinh Nhật Lên Level",
    T2: "Nhiệm Vụ Mới",
    T3: "Thêm một tuổi là thêm một level! Đăng nhập đúng giờ để cùng ăn bánh, chơi game & săn quà nhé.",
    T4: "Điểm Hẹn",
    T5: "Ảnh Chụp Màn Hình",
    T6: "GG! Cảm ơn bạn đã vào trận cùng mình.",
    DressNote: "Ví Dụ: Áo Thun Game, Tông Đen Neon",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayGamerNeon({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Gamepad />, divider: <Dash />, closing: <Gamepad />, fall: <Bit />, placeholder: <Gamepad /> }} />;
}