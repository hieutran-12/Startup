'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Confetti, Dot } from '../art/common';
import { IceCream } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayIceCreamPeach.css',
  bodyClass: 'BirthdayIceCreamPeach',
  product: 'birthday',
  texts: {
    Greeting: "Sweet Day",
    T1: "Mời Bạn Đến Dự Bữa Tiệc Ngọt Ngào Của Bé",
    T2: "Ngọt Như Kem",
    T3: "Ngày sinh nhật của bé sẽ thật mát lành với kem, bánh & tiếng cười. Đến chơi với bé nhé!",
    T4: "Bữa Tiệc Kem",
    T5: "Những Muỗng Kỷ Niệm",
    T6: "Cảm ơn bạn đã làm ngày của bé thêm ngọt ngào!",
    DressNote: "Ví Dụ: Tông Pastel Mùa Hè",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayIceCreamPeach({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <IceCream />, divider: <Confetti />, closing: <IceCream />, fall: <Dot />, placeholder: <IceCream /> }} />;
}