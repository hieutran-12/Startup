'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bit, Dash } from '../art/common';
import { Robot } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayRobotSilver.css',
  bodyClass: 'BirthdayRobotSilver',
  product: 'birthday',
  texts: {
    Greeting: "Beep Boop!",
    T1: "Mời Bạn Đến Dự Tiệc Người Máy Của Bé",
    T2: "Tín Hiệu Triệu Tập",
    T3: "Hệ thống báo: bé sắp thêm một tuổi! Mời bạn đến nạp năng lượng bằng bánh kem & trò chơi nhé.",
    T4: "Giờ Khởi Động",
    T5: "Nhật Ký Người Máy",
    T6: "Cảm ơn bạn đã kết nối cùng bé hôm nay!",
    DressNote: "Ví Dụ: Tông Xanh, Bạc",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayRobotSilver({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Robot />, divider: <Dash />, closing: <Robot />, fall: <Bit />, placeholder: <Robot /> }} />;
}