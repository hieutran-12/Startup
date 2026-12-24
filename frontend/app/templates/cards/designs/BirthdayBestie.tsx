'use client';
import { Storyboard } from '../birthdayBestie/Storyboard';
import { Journey, type Screen } from '../journey/Journey';
import { Scratch } from '../birthdayBestie/Scratch';
import { type CardMeta, sampleCard } from '../kit';
import { Letter } from '../birthdayBestie/Letter';
import { Player } from '../birthdayBestie/Player';
import { noPhoto } from '../birthdayBestie/Art';
import { Party } from '../birthdayBestie/Party';
import { Quiz } from '../birthdayBestie/Quiz';
import type { DesignProps } from '../Card';
import { Album } from '../journey/Album';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayBestie.css',
  bodyClass: 'BirthdayBestie',
  product: 'birthdayWish',
  texts: {
    Greeting: 'Mixtape Tuổi Mới',
    T1: 'Không có bài hát nào đâu, toàn chuyện của hai đứa mình thôi.',
    T2: 'Bấm Phát',
    T3: 'Tặng',
    T4: 'Kiểm Tra Tình Bạn Đột Xuất',
    T5: 'Ai là người luôn đến trễ?',
    T6: 'Tất Nhiên Là Mày',
    T7: 'Ừ thì… tao',
    T8: 'Đáp án đúng: người đang đọc thiệp này.',
    T9: 'Lúc buồn thì tụi mình làm gì?',
    T10: 'Đi Ăn',
    T11: 'Đi Ăn, Nhưng Nhiều Hơn',
    T12: 'Chuẩn. Nỗi buồn nào cũng thua một nồi lẩu.',
    T13: 'Bí mật của mày, tao giữ được bao lâu?',
    T14: 'Cả Đời',
    T15: 'Tới Lúc Có Trà Sữa',
    T16: 'Cả đời nhé. Trà sữa thì vẫn nhận.',
    T17: 'Đạt',
    T18: 'Kết quả: thân tới mức không trả lại được nữa.',
    T19: 'Vé Này Chắc Chắn Trúng',
    T20: 'Vé May Mắn Sinh Nhật',
    T21: 'Một chầu ăn tối, tao trả. Chụp màn hình lại làm bằng chứng.',
    T22: 'Lấy ngón tay cào lớp phủ đi',
    T23: 'Cào Giúp Mình',
    T24: 'Cuộn Phim Của Tụi Mình',
    T25: 'Cuộn phim này còn trống, tụi mình đi chụp thêm đi.',
    T26: 'Khoan, Thiếu Pháo Giấy',
    T27: 'Chạm Để Giật Pháo',
    T28: 'Chúc mừng sinh nhật!',
    T29: 'Lật Sang Mặt B',
    T30: 'Chúc mày tuổi mới tiền nhiều, ngủ đủ, và bớt gửi tin nhắn thoại ba phút.',
    T31: 'Bạn thân của mày,',
    T32: 'Tua Lại Từ Đầu',
    T33: 'Tiếp Theo',
  },
  labels: {
    Greeting: 'Tiêu Đề Mở Đầu',
    T1: 'Lời Dẫn Dưới Cuộn Băng',
    T2: 'Nút Phát',
    T3: 'Chữ Trước Tên Trên Nhãn Băng',
    T4: 'Tiêu Đề Bài Kiểm Tra',
    T5: 'Câu Hỏi 1',
    T6: 'Câu 1: Lựa Chọn Thứ Nhất',
    T7: 'Câu 1: Lựa Chọn Thứ Hai',
    T8: 'Câu 1: Lời Đáp',
    T9: 'Câu Hỏi 2',
    T10: 'Câu 2: Lựa Chọn Thứ Nhất',
    T11: 'Câu 2: Lựa Chọn Thứ Hai',
    T12: 'Câu 2: Lời Đáp',
    T13: 'Câu Hỏi 3',
    T14: 'Câu 3: Lựa Chọn Thứ Nhất',
    T15: 'Câu 3: Lựa Chọn Thứ Hai',
    T16: 'Câu 3: Lời Đáp',
    T17: 'Con Dấu Kết Quả',
    T18: 'Lời Kết Quả',
    T19: 'Tiêu Đề Vé Cào',
    T20: 'Tên Vé',
    T21: 'Phần Thưởng Dưới Lớp Cào',
    T22: 'Hướng Dẫn Cào Vé',
    T23: 'Nút Cào Giúp',
    T24: 'Tiêu Đề Album',
    T25: 'Lời Khi Chưa Có Ảnh',
    T26: 'Lời Trước Khi Giật Pháo',
    T27: 'Hướng Dẫn Giật Pháo',
    T28: 'Lời Chúc Mừng',
    T29: 'Nút Đọc Thư',
    T30: 'Lời Chúc Sinh Nhật',
    T31: 'Lời Kết Thư',
    T32: 'Nút Xem Lại',
    T33: 'Nút Tiếp Theo',
  },
  sample: () =>
    sampleCard('birthdayWish', {
      sender: 'Tú',
      recipient: 'Hà My',
      message: 'Tao định viết gì đó thật sâu sắc, mà nhớ lại vụ hai đứa đi lạc ba tiếng chỉ vì mày bảo “tao thuộc đường” nên thôi.\n\nNói nghiêm túc một chút: cảm ơn mày vì lúc nào gọi cũng nghe máy, kể cả hai giờ sáng. Có những chuyện tao qua được là nhờ có mày ngồi nghe tao than.\n\nTuổi mới cứ vui, cứ ồn như vậy nhé. Có gì thì gọi, tao vẫn ở đây.',
      shots: ['Hôm đi lạc ba tiếng', 'Quán lẩu quen', 'Tốt nghiệp rồi mà vẫn trễ'].map((caption) => ({ ID: '', src: '', caption })),
    }),
};
const Memories: Screen = ({ w, next }) => <Album w={w} next={next} title="T24" empty="T25" onward="T33" fallback={noPhoto} />;
const screens = [Player, Quiz, Scratch, Memories, Party, Letter];
export default function BirthdayBestie({ data }: DesignProps) {
  return <Journey data={data} meta={meta} screens={screens} board={Storyboard} />;
}
