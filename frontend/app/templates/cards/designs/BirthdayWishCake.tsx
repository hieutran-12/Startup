'use client';
import type { DesignProps } from '../Card';
import { Journey } from '../journey/Journey';
import { type CardMeta, sampleCard } from '../kit';
import { boardOf, copy } from '../party/kit';
import { CakeWish, Mosaic, Note, Sky, Slides, Wheel, Wishes } from '../wishCake/screens';

export const meta: CardMeta = {
  css: '/templates/styles/BirthdayWishCake.css',
  bodyClass: 'BirthdayWishCake',
  product: 'birthdayWish',
  ...copy([
    ['Greeting', 'Chữ Mở Đầu', 'Happy Birthday'],
    ['T1', 'Ngày Sinh (Ngày/Tháng)', '17/07'],
    ['T2', 'Dòng Dưới Bánh', 'Có một món quà nhỏ dành cho cậu...'],
    ['T3', 'Lời Nhắc Thổi Nến', 'Nhưng trước khi mở, thổi nến trước nhé'],
    ['T4', 'Hướng Dẫn Giữ Nến', 'Nhấn và giữ ngọn nến cho đến khi tắt'],
    ['T5', 'Lời Khi Đang Giữ', 'giữ nữa... giữ tiếp...'],
    ['T6', 'Lời Sau Khi Tắt Nến', 'Ngọn nến đã tắt...'],
    ['T7', 'Lời Cùng Pháo Giấy', 'nhưng cậu không đi qua năm nay một mình đâu.'],
    ['T8', 'Lời Tiếp Theo', 'Từ từ thôi nhé, Cậu. Tớ ở đây mà.'],
    ['T9', 'Lời Chuyển Màn', 'đang thu gom những kỷ niệm...'],
    ['T10', 'Nhãn Màn Điều Ước', 'MỘT ĐIỀU ƯỚC'],
    ['T11', 'Lời Mời Chọn Điều Ước', 'Bây giờ... chọn một điều ước cho\nngày sinh nhật của cậu.'],
    ['T12', 'Thẻ Ước 1', 'Hạnh phúc hơn'],
    ['T13', 'Thẻ Ước 2', 'Thật rực rỡ'],
    ['T14', 'Thẻ Ước 3', 'Nhiều may mắn'],
    ['T15', 'Thẻ Ước 4', 'Bình yên hơn'],
    ['T16', 'Lời Khi Đã Nhận Điều Ước', 'Điều ước đã được nhận. Mong nó từ từ thành hiện thực.'],
    ['T17', 'Nhãn Màn Bầu Trời', 'GỬI LÊN TRỜI'],
    ['T18', 'Dòng Trên Lời Chúc', 'Tất cả những kỷ niệm nhỏ này là dành cho cậu.'],
    ['T19', 'Lời Chúc Lớn', 'Chúc Mừng Sinh Nhật, Cậu.'],
    ['T20', 'Dòng Dưới Lời Chúc', 'Hôm nay cậu nhất định phải được ăn mừng.'],
    ['T21', 'Nút Đến Lá Thư', 'Có một lá thư dành cho cậu →'],
    ['T22', 'Hướng Dẫn Xem Ảnh', 'Chạm để dừng'],
    ['T23', 'Nút Đóng Ảnh', 'Quay lại trái tim'],
    ['T24', 'Nhãn Lá Thư', 'LÁ THƯ NHỎ'],
    ['T25', 'Nút Sau Thư', 'Vẫn còn nữa →'],
    ['T26', 'Nhãn Thiệp Cuối', 'DÀNH CHO CẬU'],
    ['T27', 'Tiêu Đề Thiệp Cuối', 'Chúc Mừng Sinh Nhật, Cậu'],
    ['T28', 'Lời Nhắn Thiệp Cuối', 'Mong điều ước cậu chọn lúc nãy thật sự tìm được đường đến với cậu trong năm nay.'],
    ['T29', 'Nút Gửi Điều Ước', 'Gửi điều ước lên trời'],
    ['T30', 'Tiêu Đề Sao Băng', 'Biến điều ước thành sao băng'],
    ['T31', 'Lời Khi Đã Gửi', 'Điều ước đã được gửi đi'],
    ['T32', 'Giải Thích Sao Băng', 'Người ta nói điều ước theo sao băng sớm muộn cũng thành hiện thực. Từ đêm nay, sẽ luôn có một ngôi sao giữ lời ước ấy giúp cậu.'],
    ['T33', 'Nút Quay Lại Thiệp', 'Quay lại thiệp'],
    ['T34', 'Nút Xem Lại', 'Bắt đầu lại từ đầu'],
    ['T35', 'Lời Khi Châm Nến', 'đang thắp nến cho cậu...'],
    ['T36', 'Lời Mời Chạm Trái Tim', 'Chạm vào trái tim để xem ảnh'],
    ['T37', 'Hướng Dẫn Chạm Sao', 'Chạm vào ngôi sao để gửi điều ước của cậu lên trời đêm.'],
  ]),
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Tớ',
      recipient: 'Khánh Linh',
      message: 'Tớ không giỏi nói mấy lời hoa mỹ, nên viết hẳn một lá thư để chúc mừng sinh nhật cậu nhé.\n\nNăm vừa rồi chắc chẳng dễ dàng gì, vậy mà cậu vẫn đi được đến hôm nay, giỏi hơn cậu nghĩ nhiều đấy.\n\nTớ chỉ mong cậu ăn ngon, ngủ đủ, bớt nghĩ nhiều và luôn có người ở bên.',
    }),
};

// Màn ảnh mở ra từ trái tim nên chỉ đứng riêng trong bảng sửa
const screens = [Wheel, CakeWish, Wishes, Mosaic, Note, Sky];
const board = boardOf([
  { name: 'Ngày Sinh', view: Wheel },
  { name: 'Bánh & Nến', view: CakeWish },
  { name: 'Điều Ước', view: Wishes },
  { name: 'Tim Kỷ Niệm', view: Mosaic },
  { name: 'Ảnh', view: Slides },
  { name: 'Lá Thư', view: Note },
  { name: 'Sao Băng', view: Sky },
]);

export default function BirthdayWishCake({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={board} />;
}
