'use client';
import { Rainbow, Sparkles, Unicorn } from '../art/birthday';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
import { Star } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayUnicornDream.css',
  bodyClass: 'BirthdayUnicornDream',
  product: 'birthday',
  texts: {
    Greeting: "Magical Day",
    T1: "Mời Bạn Đến Dự Bữa Tiệc Kỳ Diệu Của Bé",
    T2: "Lời Mời Phép Thuật",
    T3: "Kỳ lân nhỏ sắp thêm một tuổi! Hãy đến cùng bé bước vào thế giới cầu vồng, kẹo ngọt & phép màu.",
    T4: "Bữa Tiệc Phép Thuật",
    T5: "Những Khoảnh Khắc Diệu Kỳ",
    T6: "Cảm ơn bạn đã mang phép màu đến bữa tiệc của bé!",
    DressNote: "Ví Dụ: Váy Pastel, Cài Tóc Kỳ Lân",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayUnicornDream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Unicorn />, divider: <Sparkles />, closing: <Rainbow />, fall: <Star />, placeholder: <Unicorn /> }} />;
}