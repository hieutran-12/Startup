'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { Cloud, Confetti, Dot } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { Rainbow } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayRainbowPastel.css',
  bodyClass: 'BirthdayRainbowPastel',
  product: 'birthday',
  texts: {
    Greeting: "Happy Birthday",
    T1: "Mời Bạn Đến Dự Sinh Nhật Của Bé",
    T2: "Thân Mời Bạn Nhỏ",
    T3: "Bé sắp thêm một tuổi rồi! Mời bạn đến cùng bé tô thêm thật nhiều màu sắc cho ngày đặc biệt này.",
    T4: "Ngày Vui Của Bé",
    T5: "Những Sắc Màu Của Bé",
    T6: "Cảm ơn bạn đã mang cầu vồng đến bữa tiệc!",
    DressNote: "Ví Dụ: Mặc Đồ Nhiều Màu Sắc",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayRainbowPastel({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Rainbow />, divider: <Confetti />, closing: <Rainbow />, fall: <Dot />, placeholder: <Cloud /> }} />;
}