'use client';
import { Lanterns, PineHills, Star } from '../art/common';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCampingForest.css',
  bodyClass: 'BirthdayCampingForest',
  product: 'birthday',
  texts: {
    Greeting: "Into The Wild",
    T1: "Mời Bạn Đến Tiệc Sinh Nhật Cắm Trại",
    T2: "Lời Mời Phiêu Lưu",
    T3: "Lửa trại, đồ nướng, guitar & bầu trời đầy sao. Xách balo lên & đến cùng mình nhé!",
    T4: "Điểm Cắm Trại",
    T5: "Những Đêm Lửa Trại",
    T6: "Cảm ơn bạn đã cùng mình phiêu lưu thêm một tuổi.",
    DressNote: "Ví Dụ: Đồ Dã Ngoại, Giày Thể Thao",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayCampingForest({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <PineHills />, divider: <Lanterns />, closing: <PineHills />, fall: <Star />, placeholder: <PineHills /> }} />;
}