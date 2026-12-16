'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { Kitty } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayKittyPeach.css',
  bodyClass: 'BirthdayKittyPeach',
  product: 'birthday',
  texts: {
    Greeting: "Meow Meow",
    T1: "Mời Bạn Đến Dự Tiệc Của Mèo Con",
    T2: "Lời Mời Meo Meo",
    T3: "Bé mèo nhỏ sắp thêm một tuổi! Mời bạn đến cùng chơi, ăn bánh & chụp thật nhiều ảnh xinh nhé.",
    T4: "Bữa Tiệc Meo Meo",
    T5: "Những Khoảnh Khắc Đáng Yêu",
    T6: "Cảm ơn bạn đã đến chung vui cùng bé!",
    DressNote: "Ví Dụ: Cài Tai Mèo, Tông Hồng",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayKittyPeach({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Kitty />, divider: <HeartLine />, closing: <Kitty />, fall: <Heart />, placeholder: <Kitty /> }} />;
}