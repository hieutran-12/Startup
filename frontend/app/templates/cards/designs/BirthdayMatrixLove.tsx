'use client';
import type { DesignProps } from '../Card';
import { Journey } from '../journey/Journey';
import { type CardMeta, sampleCard } from '../kit';
import { Rain } from '../matrixLove/paint';
import { Book, Countdown, Finale, Party } from '../matrixLove/screens';
import { boardOf, copy } from '../party/kit';

export const meta: CardMeta = {
  css: '/templates/styles/BirthdayMatrixLove.css',
  bodyClass: 'BirthdayMatrixLove',
  product: 'birthdayWish',
  ...copy([
    ['T1', 'Nút Bắt Đầu', 'Chạm để mở quà'],
    ['T2', 'Chữ Chấm Lần Lượt (Mỗi Dòng Một Chữ)', 'HAPPY\nBIRTHDAY\nTO YOU'],
    ['T3', 'Chữ Đèn Trên Hai Chú Mèo', 'HAPPY BIRTHDAY'],
    ['T4', 'Lời Trên Bìa Sổ', 'Chúc mừng sinh nhật nha!'],
    ['T5', 'Lời Từng Trang (Mỗi Dòng Một Trang)', 'Chúc em ly trà sữa nào cũng đúng vị\nChúc em luôn vui vẻ và hạnh phúc\nChúc em tuổi mới luôn được cưng chiều'],
    ['T6', 'Hướng Dẫn Lật Trang', 'Chạm để lật trang'],
    ['T7', 'Nút Sau Sổ Ảnh', 'Còn một điều nữa'],
    ['T8', 'Lời Dưới Trái Tim', 'Thương em nhiều lắm'],
    ['T9', 'Nút Xem Lại', 'Xem lại'],
  ]),
  sample: () => sampleCard('birthdayWish', { sender: 'Anh Minh', recipient: 'Em Linh', message: 'Tuổi mới cứ cười thật nhiều, còn lại để anh lo.' }),
};

const screens = [Countdown, Party, Book, Finale];
const board = boardOf(['Đếm Ngược', 'Bữa Tiệc', 'Sổ Ảnh', 'Trái Tim'].map((name, i) => ({ name, view: screens[i] })));
const backdrop = <Rain />;

export default function BirthdayMatrixLove({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={board} backdrop={backdrop} />;
}
