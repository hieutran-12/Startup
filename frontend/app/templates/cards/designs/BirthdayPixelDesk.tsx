'use client';
import type { DesignProps } from '../Card';
import { Journey } from '../journey/Journey';
import { type CardMeta, sampleCard } from '../kit';
import { boardOf, copy } from '../party/kit';
import { Ask, Bloom, Scene } from '../pixelDesk/screens';

export const meta: CardMeta = {
  css: '/templates/styles/BirthdayPixelDesk.css',
  bodyClass: 'BirthdayPixelDesk',
  product: 'birthdayWish',
  ...copy([
    ['T1', 'Chữ Dưới Phong Bì', 'Chạm vào phong bì'],
    ['T2', 'Nút Trên Thảm Hoa', 'Chạm để mở'],
    ['T3', 'Câu Hỏi 1', 'cậu ước một điều sinh nhật nhé?'],
    ['T4', 'Nút Đồng Ý', 'Có'],
    ['T5', 'Nút Từ Chối', 'Không'],
    ['T6', 'Câu Hỏi 2', 'LỖI 404: không tìm thấy chữ “không”. Thử lại đi mà.'],
    ['T7', 'Nút Đồng Ý 2', 'Bắt đầu'],
    ['T8', 'Nút Từ Chối 2', 'Bỏ qua'],
    ['T9', 'Câu Hỏi 3', 'Chắc chưa đó?\nChỉ một điều ước bé xíu thôi.'],
    ['T10', 'Nút Đồng Ý 3', 'Ok'],
    ['T11', 'Chữ Trên Thanh Tải', 'CHẠM ĐỂ TẢI'],
    ['T12', 'Biển Chữ 1', 'happy'],
    ['T13', 'Biển Chữ 2', 'birthday,'],
    ['T14', 'Lời Nhắn Thoại', 'Bấm phát, có lời chúc sinh nhật'],
    ['T15', 'Tên Bó Hoa', 'Bó hoa của cậu'],
    ['T16', 'Tên Danh Sách Nhạc', 'Nhạc cho cậu!'],
    ['T17', 'Người Chọn Nhạc', 'gửi từ'],
    ['T18', 'Các Bài Hát (Mỗi Dòng Một Bài)', 'Bài hát của tụi mình\nHappy Birthday\nBản nhạc nến lung linh\nChiều mình gặp nhau\nHappy Birthday (8-bit)'],
    ['T19', 'Tên Sổ Ảnh', 'Birthday Book'],
    ['T20', 'Lời Dưới Sổ Ảnh', 'mong mọi tuổi mới\ncủa cậu đều vui'],
    ['T21', 'Dòng Mở Đầu Thư', 'gửi người tớ quý nhất,'],
    ['T22', 'Lời Khen Bay Quanh (Mỗi Dòng Một Từ)', 'tốt bụng\nvui tính\ndũng cảm\nxinh xắn\nngọt ngào\nrạng rỡ\ndiệu kỳ\ncủa tớ'],
    ['T23', 'Dòng Dưới Ảnh Tròn', 'ước đi, điều ước đang thành thật rồi'],
    ['T24', 'Nút Xem Lại', 'Xem lại'],
    ['T25', 'Nút Trái Tim', 'Còn nữa nè'],
  ]),
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Liam',
      recipient: 'Emma',
      message: 'Chúc mừng sinh nhật, Emma!\n\nThêm một năm có cậu, tớ vẫn chưa tin là mình được cùng cậu đón ngày này. Cứ ước đi, thổi nến đi, vì điều ước của tớ đã thành thật từ ngày gặp cậu rồi.\n\nMở hết từng món nhé. Tất cả là của cậu đó.',
      shots: ['Ngày đầu gặp', 'Quán quen', 'Đi lạc', 'Sinh nhật năm ngoái'].map((caption) => ({ ID: '', src: '', caption })),
    }),
};

const screens = [Bloom, Ask, Scene];
const board = boardOf(['Phong Bì & Thảm Hoa', 'Cửa Sổ Điều Ước', 'Khu Rừng Quà'].map((name, i) => ({ name, view: screens[i] })));

export default function BirthdayPixelDesk({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={board} />;
}
