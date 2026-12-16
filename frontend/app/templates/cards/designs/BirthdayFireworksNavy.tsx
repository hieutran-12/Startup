'use client';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Constellation, Star } from '../art/common';
import { Sparkles } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayFireworksNavy.css',
  bodyClass: 'BirthdayFireworksNavy',
  product: 'birthday',
  texts: {
    Greeting: "Light It Up",
    T1: "Mời Bạn Đến Đêm Sinh Nhật Rực Rỡ",
    T2: "Thư Mời",
    T3: "Một năm thật nhiều điều đáng nhớ, & mình muốn cùng bạn khép lại nó bằng một đêm thật rực rỡ.",
    T4: "Đêm Hôm Ấy",
    T5: "Những Khoảnh Khắc Rực Sáng",
    T6: "Cảm ơn bạn đã thắp sáng tuổi mới của mình.",
    DressNote: "Ví Dụ: Ánh Kim, Lấp Lánh",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayFireworksNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Sparkles />, divider: <Constellation />, closing: <Sparkles />, fall: <Star />, placeholder: <Star /> }} />;
}