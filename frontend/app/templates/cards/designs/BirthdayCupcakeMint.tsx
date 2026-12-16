'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bunting, Dot, Gift } from '../art/common';
import { Cupcake } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCupcakeMint.css',
  bodyClass: 'BirthdayCupcakeMint',
  product: 'birthday',
  texts: {
    Greeting: "Happy Birthday",
    T1: "Mời Bạn Đến Ăn Bánh Cùng Bé",
    T2: "Thân Mời",
    T3: "Bé đã chuẩn bị thật nhiều bánh ngọt, trò chơi & những tràng cười. Chỉ còn thiếu mỗi bạn thôi!",
    T4: "Bữa Tiệc Ngọt Ngào",
    T5: "Khoảnh Khắc Của Bé",
    T6: "Cảm ơn bạn đã đến chung vui cùng bé!",
    DressNote: "Ví Dụ: Mặc Tông Pastel",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayCupcakeMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Cupcake />, divider: <Bunting />, closing: <Gift />, fall: <Dot />, placeholder: <Cupcake /> }} />;
}