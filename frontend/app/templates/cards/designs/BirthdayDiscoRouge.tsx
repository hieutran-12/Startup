'use client';
import type { DesignProps } from '../Card';
import { adultBirthday } from '../copy';
import { Invite } from '../discoRouge/Invite';
import type { CardMeta } from '../kit';
import { copy } from '../party/kit';

export const meta: CardMeta = {
  css: '/templates/styles/BirthdayDiscoRouge.css',
  bodyClass: 'BirthdayDiscoRouge',
  product: 'birthday',
  ...copy([
    ['T1', 'Chữ Trên Phong Bì', 'Bạn được mời!'],
    ['T2', 'Nút Mở Phong Bì', 'CHẠM VÀO PHONG BÌ!'],
    ['T3', 'Lời Mời', 'Trân trọng mời bạn đến'],
    ['T4', 'Tên Buổi Tiệc (Số Tuổi Tự Thêm Sau)', 'Tiệc Sinh Nhật Tuổi'],
    ['T5', 'Dòng Dưới Ngày', 'Cùng nhau ăn mừng, lưu lại kỷ niệm\nvà có một ngày thật đáng nhớ!'],
    ['T6', 'Chữ Quanh Đĩa Nhạc', 'chạm để nghe nhạc!'],
    ['T7', 'Nút Bản Đồ', 'Xem bản đồ'],
    ['T8', 'Tiêu Đề Nội Quy', 'Nội quy buổi tiệc'],
    ['T9', 'Nội Quy (Mỗi Dòng Một Điều)', 'Ăn mặc lịch sự, khuyến khích đồ đen\nKhông mang vật sắc nhọn, nguy hiểm\nKhông hút thuốc trong khu vực tiệc\nTôn trọng mọi người và chơi hết mình'],
    ['T10', 'Tiêu Đề Phiếu Xác Nhận', 'RSVP'],
    ['T11', 'Lựa Chọn Đến', 'Chắc chắn rồi, không bỏ lỡ đâu!'],
    ['T12', 'Lựa Chọn Không Đến', 'Tiếc quá, lần này mình không đến được'],
    ['T13', 'Nút Gửi Xác Nhận', 'Gửi xác nhận'],
    ['T14', 'Ghi Chú Dưới Phiếu', 'Lời xác nhận được soạn sẵn để bạn gửi cho chủ tiệc.'],
    ['T15', 'Lời Kết', 'Hẹn gặp bạn ở bữa tiệc!'],
  ]),
  sample: adultBirthday,
};

export default function BirthdayDiscoRouge({ data }: DesignProps) {
  return <Invite data={data} meta={meta} />;
}
