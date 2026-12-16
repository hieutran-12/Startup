'use client';
import { Balloons, CircusTent } from '../art/birthday';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bit, Bunting } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCircusRed.css',
  bodyClass: 'BirthdayCircusRed',
  product: 'birthday',
  texts: {
    Greeting: "Roll Up! Roll Up!",
    T1: "Kính Mời Quý Khán Giả Đến Rạp Xiếc Sinh Nhật",
    T2: "Vé Mời Đặc Biệt",
    T3: "Đêm diễn sinh nhật hoành tráng nhất năm sắp bắt đầu! Bỏng ngô, ảo thuật & thật nhiều tiếng cười đang chờ bạn.",
    T4: "Giờ Mở Màn",
    T5: "Hậu Trường",
    T6: "Cảm ơn quý khán giả đã đến xem buổi diễn!",
    DressNote: "Ví Dụ: Mặc Đồ Sặc Sỡ",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayCircusRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <CircusTent />, divider: <Bunting />, closing: <Balloons />, fall: <Bit />, placeholder: <CircusTent /> }} />;
}