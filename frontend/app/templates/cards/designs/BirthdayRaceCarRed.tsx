'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { RaceCar } from '../art/birthday';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayRaceCarRed.css',
  bodyClass: 'BirthdayRaceCarRed',
  product: 'birthday',
  texts: {
    Greeting: "Ready, Set, Go!",
    T1: "Mời Bạn Đến Đường Đua Sinh Nhật Của Bé",
    T2: "Vé Vào Đường Đua",
    T3: "Tay đua nhí sắp thêm một tuổi! Mời bạn đến xuất phát cùng bé với bánh kem, trò chơi & thật nhiều niềm vui.",
    T4: "Giờ Xuất Phát",
    T5: "Những Vòng Đua",
    T6: "Cảm ơn bạn đã về đích cùng bé!",
    DressNote: "Ví Dụ: Đồ Thể Thao Đỏ Trắng",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayRaceCarRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <RaceCar />, divider: <Dash />, closing: <RaceCar />, placeholder: <RaceCar /> }} />;
}