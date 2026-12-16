'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Balloons, Cake } from '../art/birthday';
import { Bit, Confetti } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayBalloonPink.css',
  bodyClass: 'BirthdayBalloonPink',
  product: 'birthday',
  texts: {
    Greeting: "Happy Birthday",
    T1: "Mời Bạn Đến Dự Tiệc Sinh Nhật Của Bé",
    T2: "Thân Mời",
    T3: "Bé rất mong được đón bạn đến chung vui, thổi nến & cùng nhau tạo nên một ngày thật đáng nhớ!",
    T4: "Bữa Tiệc",
    T5: "Khoảnh Khắc Của Bé",
    T6: "Sự có mặt của bạn là món quà ý nghĩa nhất.",
    DressNote: "Ví Dụ: Mặc Tông Pastel",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayBalloonPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Balloons />, divider: <Confetti />, closing: <Cake />, fall: <Bit />, placeholder: <Balloons /> }} />;
}