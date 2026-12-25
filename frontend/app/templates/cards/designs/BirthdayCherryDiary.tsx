'use client';
import type { DesignProps } from '../Card';
import { Calendar, Gifts, Lock } from '../cherryDiary/screens';
import { Journey } from '../journey/Journey';
import { type CardMeta, nextDate, sampleCard } from '../kit';
import { boardOf, copy } from '../party/kit';

const birthday = nextDate(12, 2).split('-').reverse().join('/');

export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCherryDiary.css',
  bodyClass: 'BirthdayCherryDiary',
  product: 'birthdayWish',
  ...copy([
    ['Greeting', 'Chữ Trên Ảnh', 'Happy\nBirthday'],
    ['T1', 'Lời Mời Nhập Mật Mã', 'NHẬP MẬT MÃ ĐỂ MỞ CỬA'],
    ['T2', 'Mật Mã (4 Số)', birthday.slice(0, 5).replace('/', '')],
    ['T3', 'Gợi Ý Mật Mã', `Gợi ý: ngày sinh của cậu đó (${birthday.slice(0, 5).replace('/', '')})`],
    ['T4', 'Ngày Sinh Trên Lịch (Ngày/Tháng/Năm)', birthday],
    ['T5', 'Lời Chúc Mừng Tuổi', 'Chúc mừng\ntuổi 20'],
    ['T6', 'Chữ Điểm Nhấn', 'rực rỡ'],
    ['T7', 'Chữ Trên Ô Ngày Sinh', 'Your special day'],
    ['T8', 'Tiêu Đề Chọn Phong Bì', 'KHUI SÍT RỊT NHA'],
    ['T9', 'Chữ Trên Đĩa Nhạc', 'chạm vào đĩa nhạc'],
    ['T10', 'Góc Trái Đĩa Nhạc', 'BÀI HÁT'],
    ['T11', 'Góc Phải Đĩa Nhạc', 'DÀNH\nCHO CẬU'],
    ['T12', 'Lời Trên Bưu Thiếp', 'Cảm ơn vì đã đồng hành cùng nhau'],
    ['T13', 'Tuổi Trên Bưu Thiếp', '20 tuổi'],
    ['T14', 'Lời Kết', 'Món quà nho nhỏ dành tặng cậu,\nmong là cậu đã thích nó nhaaa'],
    ['T15', 'Nút Xem Lại', 'Xem lại'],
  ]),
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Chanh',
      recipient: 'Khánh Linh',
      message: 'Mong tuổi mới sẽ mang đến cho cậu thật nhiều niềm vui, những điều bất ngờ đáng yêu và cả những cơ hội tuyệt vời. Chúc cậu luôn xinh đẹp, bình an, tự tin theo đuổi những điều mình thích.\n\nCảm ơn cậu vì đã xuất hiện trong cuộc đời tớ, cùng tớ chia sẻ những câu chuyện chẳng đầu chẳng cuối và tạo nên thật nhiều kỷ niệm đáng nhớ.\n\nTuổi mới thật rực rỡ nhé!',
    }),
};

const screens = [Lock, Calendar, Gifts];
const board = boardOf(['Mật Mã', 'Cuốn Lịch', 'Ba Phong Bì & Quà'].map((name, i) => ({ name, view: screens[i] })));

export default function BirthdayCherryDiary({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={board} />;
}
