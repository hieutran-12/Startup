'use client';
import type { DesignProps } from '../Card';
import { Journey } from '../journey/Journey';
import { type CardMeta, sampleCard } from '../kit';
import { LuckProvider } from '../luckyGoat/luck';
import { Backdrop } from '../luckyGoat/parts';
import { Letter, Mascot, Opening, Remind, Shake } from '../luckyGoat/screens';
import { boardOf, copy } from '../party/kit';

export const meta: CardMeta = {
  css: '/templates/styles/TetLuckyGoat.css',
  bodyClass: 'TetLuckyGoat',
  product: 'tetLucky',
  ...copy([
    ['Greeting', 'Tiêu Đề Mở Đầu', 'LẮC LỘC XUÂN'],
    ['T1', 'Dòng Năm', 'ĐINH MÙI 2027'],
    ['T2', 'Dòng Dưới Tiêu Đề', 'RINH QUÀ NHƯ Ý'],
    ['T3', 'Nút Mở Thiệp', 'MỞ THIỆP'],
    ['T4', 'Lời Chào Của Dê', 'Xin chào! Mình là linh vật Đinh Mùi 2027!'],
    ['T5', 'Câu Hỏi Của Dê', 'Bạn đã sẵn sàng đón lộc xuân chưa?'],
    ['T6', 'Gợi Ý Chạm Vào Dê', 'Chạm vào mình để nghe chuông nhé'],
    ['T7', 'Nút Đến Lá Thư', 'Mình sẵn sàng rồi'],
    ['T8', 'Tiêu Đề Lá Thư', 'Thư Chúc Xuân'],
    ['T9', 'Lời Xưng Hô', 'Thân gửi'],
    ['T10', 'Dòng Trên Chữ Ký', 'Xuân Đinh Mùi 2027'],
    ['T11', 'Lời Dẫn Sang Màn Sau', 'Phía trước còn có một chút lộc xuân đang chờ bạn!'],
    ['T12', 'Nút Xem Lời Nhắc', 'Xem tiếp'],
    ['T13', 'Tiêu Đề Lời Nhắc', 'Lộc Xuân Trao Tay'],
    ['T14', 'Lời Nhắc Nhận Lộc', 'Đừng quên nhận phong bao nhé! Hãy nghĩ về một điều ước đầu năm rồi lắc thật nhẹ, vì mỗi người chỉ mở được một lần.'],
    ['T15', 'Nút Đến Phong Bao', 'Nhận phong bao'],
    ['T16', 'Tiêu Đề Lắc Phong Bao', 'Lắc Lộc Đầu Năm'],
    ['T17', 'Hướng Dẫn Lắc', 'Lắc điện thoại hoặc chạm để mở phong bao.'],
    ['T18', 'Lời Nhắn Nhận Quà', 'Chụp lại màn hình này gửi cho người tặng để nhận lì xì nhé!'],
    ['T19', 'Tiêu Đề Khi Hết Phong Bao', 'Phong bao đã trao hết rồi'],
    ['T20', 'Lời Khi Hết Phong Bao', 'Lộc đầu năm đã có chủ, nhưng lời chúc an khang vẫn dành trọn cho bạn.'],
  ]),
  sample: () =>
    sampleCard('tetLucky', {
      sender: 'Bố Mẹ',
      recipient: 'cả nhà',
      message: 'Năm Đinh Mùi gõ cửa, bố mẹ chúc các con một năm thật khỏe mạnh, đi đâu cũng gặp người thương, làm gì cũng thấy lòng vui.\n\nMong nhà mình lúc nào cũng đủ đầy tiếng cười, bữa cơm nào cũng có mặt nhau.\n\nChúc mừng năm mới, vạn sự như ý!',
    }),
};

const screens = [Opening, Mascot, Letter, Remind, Shake];
const board = boardOf([
  { name: 'Mở Thiệp', view: Opening },
  { name: 'Linh Vật Dê', view: Mascot },
  { name: 'Thư Chúc Xuân', view: Letter },
  { name: 'Nhắc Nhận Lộc', view: Remind },
  { name: 'Lắc Phong Bao', view: Shake },
]);

export default function TetLuckyGoat({ data }: DesignProps) {
  return (
    <LuckProvider key={data?.guestSlug} slug={data?.guestSlug}>
      <Journey data={data} meta={meta} screens={screens} board={board} backdrop={<Backdrop />} />
    </LuckProvider>
  );
}
