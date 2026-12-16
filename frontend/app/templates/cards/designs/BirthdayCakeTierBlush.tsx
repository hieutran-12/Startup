'use client';
import { birthdayLabels, womanBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Petal } from '../art/common';
import { Cake } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCakeTierBlush.css',
  bodyClass: 'BirthdayCakeTierBlush',
  product: 'birthday',
  texts: {
    Greeting: "Make A Wish",
    T1: "Mời Bạn Đến Dự Tiệc Sinh Nhật Của Mình",
    T2: "Lời Mời",
    T3: "Thổi nến, ước một điều thật đẹp & có những người thân yêu bên cạnh. Mong bạn sẽ đến nhé!",
    T4: "Buổi Tiệc",
    T5: "Khoảnh Khắc",
    T6: "Cảm ơn bạn đã là một phần trong điều ước của mình.",
    DressNote: "Ví Dụ: Tông Hồng Phấn, Trắng",
  },
  labels: birthdayLabels,
  sample: womanBirthday,
};
export default function BirthdayCakeTierBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Cake />, divider: <Flourish />, closing: <Cake />, fall: <Petal />, placeholder: <Cake /> }} />;
}