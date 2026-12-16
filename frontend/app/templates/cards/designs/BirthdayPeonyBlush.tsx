'use client';
import { Corner, Flourish, Peony, Petal } from '../art/common';
import { birthdayLabels, womanBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayPeonyBlush.css',
  bodyClass: 'BirthdayPeonyBlush',
  product: 'birthday',
  texts: {
    Greeting: "Happy Birthday",
    T1: "Trân Trọng Kính Mời Bạn Đến Dự Tiệc Sinh Nhật",
    T2: "Lời Mời",
    T3: "Một tuổi mới dịu dàng như những đóa mẫu đơn. Rất mong bạn đến chung vui trong buổi tối thật ấm áp này.",
    T4: "Buổi Tối Đặc Biệt",
    T5: "Khoảnh Khắc",
    T6: "Cảm ơn bạn đã luôn ở bên mình.",
    DressNote: "Ví Dụ: Tông Hồng Phấn, Trắng, Ánh Vàng",
  },
  labels: birthdayLabels,
  sample: womanBirthday,
};
export default function BirthdayPeonyBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Peony />, divider: <Flourish />, closing: <Peony />, fall: <Petal />, corner: <Corner />, placeholder: <Peony /> }} />;
}