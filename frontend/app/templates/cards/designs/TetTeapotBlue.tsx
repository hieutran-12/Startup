'use client';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Teacup } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Teapot } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetTeapotBlue.css',
  bodyClass: 'TetTeapotBlue',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Thanh Nhã",
    T1: "Chén Trà Thơm, Xuân Thêm Ấm",
    T2: "Lời Chúc Năm Mới",
    T4: "Hẹn Thưởng Trà Đầu Xuân",
    T5: "Ngày Xuân Thanh Nhã",
    T6: "Chúc năm mới thanh nhã, bình yên như men gốm lam.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetTeapotBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Teapot />, divider: <Flourish />, closing: <Teacup />, placeholder: <Teapot /> }} />;
}