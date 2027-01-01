'use client';
import { type CardMeta, sampleCard } from '../kit';
import { boardOf, copy } from '../party/kit';
import { Backdrop } from '../skyLantern/parts';
import { Choose } from '../skyLantern/Choose';
import { Journey } from '../journey/Journey';
import { Light } from '../skyLantern/Light';
import { Moon } from '../skyLantern/Moon';
import { NightProvider } from '../skyLantern/Night';
import { Opening } from '../skyLantern/Opening';
import { Sky } from '../skyLantern/Sky';
import type { DesignProps } from '../Card';
export const meta: CardMeta = {
  css: '/templates/styles/TetSkyLantern.css',
  bodyClass: 'TetSkyLantern',
  product: 'lunarNewYear',
  ...copy([
    ['Greeting', 'Tiêu Đề Mở Đầu', 'Đêm Thả Đèn Trời'],
    ['T1', 'Dòng Dưới Tiêu Đề', 'Có Một Chỗ Trên Thuyền Dành Cho Bạn'],
    ['T2', 'Nút Mở Thiệp', 'THẮP SÁNG PHỐ ĐÊM'],
    ['T3', 'Tiêu Đề Chọn Điều Ước', 'Năm Mới, Bạn Ước Gì?'],
    ['T4', 'Lời Dê Khi Chưa Chọn', 'Chạm Vào Một Thẻ Nhé. Dê Đang Nghe Đây!'],
    ['T5', 'Nút Chọn Xong', 'BUỘC VÀO ĐÈN'],
    ['T6', 'Tiêu Đề Thắp Đèn', 'Thắp Lên Điều Ước'],
    ['T7', 'Nút Thắp Đèn', 'GIỮ ĐỂ THẮP ĐÈN'],
    ['T8', 'Khi Đèn Đã Sáng', 'Đèn Muốn Bay Rồi Kìa!'],
    ['T9', 'Nút Thả Đèn', 'THẢ ĐÈN LÊN TRỜI'],
    ['T10', 'Tiêu Đề Trên Trời', 'Trời Đầy Lộc!'],
    ['T11', 'Lời Dê Trên Trời', 'Chạm Vào Những Chiếc Đèn Đỏ Để Lộc Rơi Xuống.'],
    ['T12', 'Nút Xem Thư', 'MỞ THƯ CHÚC'],
    ['T13', 'Lời Chúc Cuối', 'Chúc Mừng Năm Mới Đinh\u00A0Mùi\u00A02027'],
    ['T14', 'Lời Xưng Hô', 'Thân Gửi'],
    ['T15', 'Dòng Trên Chữ Ký', 'Đêm Đầu Năm Đinh Mùi 2027'],
    ['T16', 'Nhãn Điều Ước', 'Điều Ước Đã Bay Lên Trời'],
    ['T17', 'Nhãn Số Lộc', 'Bạn Hứng Được'],
    ['T18', 'Nút Thả Lại', 'THẢ LẠI'],
    ['T19', 'Nút Chia Sẻ', 'CHIA SẺ'],
  ]),
  sample: () =>
    sampleCard('lunarNewYear', {
      sender: 'Gia Đình Minh Anh',
      recipient: 'Cả Nhà Mình',
      message: 'Năm mới chúc cả nhà lòng luôn nhẹ, nhà luôn ấm, đường đi luôn có ánh đèn chờ sẵn.\n\nThương nhau thật nhiều nhé!',
    }),
};
const screens = [Opening, Choose, Light, Sky, Moon];
const board = boardOf([
  { name: 'Phố Đêm Lên Đèn', view: Opening },
  { name: 'Chọn Điều Ước', view: Choose },
  { name: 'Thắp Đèn', view: Light },
  { name: 'Hứng Lộc Trên Trời', view: Sky },
  { name: 'Thư Dưới Trăng', view: Moon },
]);
export default function TetSkyLantern({ data }: DesignProps) {
  return (
    <NightProvider key={data?.guestSlug} slug={data?.guestSlug}>
      <Journey data={data} meta={meta} screens={screens} board={board} backdrop={!data?.edit && <Backdrop />} loop={1} />
    </NightProvider>
  );
}