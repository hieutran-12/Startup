'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Confetti, Dot } from '../art/common';
import { Donut } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayDonutPink.css',
  bodyClass: 'BirthdayDonutPink',
  product: 'birthday',
  texts: {
    Greeting: "Sweet Birthday",
    T1: "Mời Bạn Đến Dự Tiệc Ngọt Của Bé",
    T2: "Thân Mời",
    T3: "Bé đã chuẩn bị thật nhiều bánh ngọt & trò chơi vui. Đến chung vui cùng bé nhé!",
    T4: "Bữa Tiệc Ngọt",
    T5: "Khoảnh Khắc Của Bé",
    T6: "Cảm ơn bạn đã đến làm ngày của bé thêm ngọt ngào!",
    DressNote: "Ví Dụ: Tông Hồng, Trắng",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayDonutPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Donut />, divider: <Confetti />, closing: <Donut />, fall: <Dot />, placeholder: <Donut /> }} />;
}