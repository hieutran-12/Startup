'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Cake, PartyHat } from '../art/birthday';
import { Bit, Confetti } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayPartyHatYellow.css',
  bodyClass: 'BirthdayPartyHatYellow',
  product: 'birthday',
  texts: {
    Greeting: "Let's Party!",
    T1: "Đội Mũ Lên & Quẩy Cùng Bé Nào",
    T2: "Lời Mời Dự Tiệc",
    T3: "Mũ tiệc đã sẵn, bánh kem đã sẵn, chỉ chờ bạn đến để bữa tiệc chính thức bắt đầu!",
    T4: "Giờ G",
    T5: "Album Siêu Quậy",
    T6: "Hẹn gặp bạn ở bữa tiệc vui nhất năm nhé!",
    DressNote: "Ví Dụ: Đội Mũ Tiệc, Mặc Thật Sặc Sỡ",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayPartyHatYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <PartyHat />, divider: <Confetti />, closing: <Cake />, fall: <Bit />, placeholder: <PartyHat /> }} />;
}