'use client';
import { type CardMeta, sampleCard } from '../kit';
import { FairProvider } from '../springFair/luck';
import { Opening } from '../springFair/Opening';
import { Reading } from '../springFair/Reading';
import { Curtain } from '../springFair/parts';
import { boardOf, copy } from '../party/kit';
import { Journey } from '../journey/Journey';
import { Stall } from '../springFair/Stall';
import { Shake } from '../springFair/Shake';
import { Gift } from '../springFair/Gift';
import type { DesignProps } from '../Card';
export const meta: CardMeta = {
  css: '/templates/styles/TetSpringFair.css',
  bodyClass: 'TetSpringFair',
  product: 'lunarNewYear',
  ...copy([
    ['Greeting', 'Tiêu Đề Mở Đầu', 'Chúc Mừng Năm Mới!'],
    ['T1', 'Dòng Dưới Tiêu Đề', 'Vạn Sự Như Ý – An Khang Thịnh Vượng'],
    ['T2', 'Nút Mở Thiệp', 'MỞ THIỆP'],
    ['T21', 'Chữ Trên Phong Bao', 'Xuân'],
    ['T3', 'Biển Hiệu Quầy Xăm', 'HỘI XUÂN XIN XĂM'],
    ['T4', 'Lời Hướng Dẫn', 'Lắc Nhẹ Tay, Vận May Sẽ Tới!'],
    ['T5', 'Lời Dê Ở Quầy (Mỗi Dòng Một Câu)', 'Khách quý tới rồi! Xăm nhà dê vui là chính, linh là phụ.\nNghĩ về một điều ước đi, dê hứa không nghe lén.\nĐừng gõ sừng dê nữa, gõ ống xăm mới có quẻ!'],
    ['T6', 'Nút Bắt Đầu', 'BẮT ĐẦU XIN XĂM'],
    ['T7', 'Tiêu Đề Lắc Xăm', 'Lắc Ống Xin Xăm'],
    ['T8', 'Hướng Dẫn Lắc', 'Nhấn Giữ Nút Hoặc Lắc Điện Thoại Cho Đến Khi Quẻ Bật Ra'],
    ['T9', 'Nút Lắc', 'GIỮ ĐỂ LẮC XĂM'],
    ['T10', 'Lời Dê Khi Lắc (Mỗi Dòng Một Câu)', 'Hồi hộp quá, dê run hết cả sừng!\nMạnh nữa lên, lộc đang ngái ngủ!\nSắp ra rồi, sắp ra rồi!\nQuẻ nào cũng tốt, dê bảo đảm!'],
    ['T11', 'Khi Quẻ Bật Ra', 'Quẻ Đã Chọn Bạn!'],
    ['T12', 'Nhãn Tờ Quẻ', 'Quẻ Đầu Năm'],
    ['T13', 'Nhãn Lời Khuyên', 'Dê Dặn Nhỏ'],
    ['T14', 'Nút Nhận Lì Xì', 'NHẬN LÌ XÌ'],
    ['T16', 'Tiêu Đề Trước Khi Mở Lì Xì', 'Lì Xì Đầu Năm Của Bạn'],
    ['T22', 'Chữ Trên Phong Bao Lì Xì', 'Lộc'],
    ['T24', 'Nút Mở Lì Xì', 'MỞ LÌ XÌ'],
    ['T15', 'Lời Chúc Cuối', 'Chúc Bạn Một Năm Đinh\u00A0Mùi\u00A02027 Bình\u00A0An, May Mắn Và Phát Tài!'],
    ['T17', 'Lời Xưng Hô', 'Thân Gửi'],
    ['T18', 'Dòng Trên Chữ Ký', 'Xuân Đinh Mùi 2027'],
    ['T23', 'Nhãn Quẻ Đã Rút', 'Quẻ Của Bạn'],
    ['T19', 'Nút Xin Lại', 'XIN XĂM LẠI'],
    ['T20', 'Nút Chia Sẻ', 'CHIA SẺ KẾT QUẢ'],
  ]),
  sample: () =>
    sampleCard('lunarNewYear', {
      sender: 'Gia Đình Minh Anh',
      recipient: 'Cả Nhà Mình',
      message: 'Năm mới chúc cả nhà thật nhiều sức khỏe, đi đâu cũng gặp chuyện vui, làm gì cũng có người thương bên cạnh.\n\nMong mâm cơm nào cũng đủ mặt, tiếng cười nào cũng giòn tan!',
    }),
};
const screens = [Opening, Stall, Shake, Reading, Gift];
const board = boardOf([
  { name: 'Mở Thiệp Đón Xuân', view: Opening },
  { name: 'Hội Xuân Xin Xăm', view: Stall },
  { name: 'Lắc Ống Xăm', view: Shake },
  { name: 'Giải Quẻ', view: Reading },
  { name: 'Lì Xì Đầu Năm', view: Gift },
]);
export default function TetSpringFair({ data }: DesignProps) {
  return (
    <FairProvider key={data?.guestSlug} slug={data?.guestSlug}>
      <Journey data={data} meta={meta} screens={screens} board={board} backdrop={!data?.edit && <Curtain />} loop={2} />
    </FairProvider>
  );
}