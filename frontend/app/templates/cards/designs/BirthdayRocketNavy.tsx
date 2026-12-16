'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Constellation, Star } from '../art/common';
import { Planet, Rocket } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayRocketNavy.css',
  bodyClass: 'BirthdayRocketNavy',
  product: 'birthday',
  texts: {
    Greeting: "Blast Off!",
    T1: "Cùng Bé Bay Vào Vũ Trụ Sinh Nhật",
    T2: "Lệnh Triệu Tập",
    T3: "Phi hành gia nhí sắp tròn thêm một tuổi! Mời bạn lên tàu cùng khám phá bữa tiệc giữa các vì sao.",
    T4: "Giờ Phóng Tàu",
    T5: "Nhật Ký Phi Hành",
    T6: "Cảm ơn bạn đã bay cùng bé tới tận cung trăng!",
    DressNote: "Ví Dụ: Trang Phục Phi Hành Gia Hoặc Tông Xanh",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayRocketNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Rocket />, divider: <Constellation />, closing: <Planet />, fall: <Star />, placeholder: <Planet /> }} />;
}