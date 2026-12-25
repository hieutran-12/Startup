'use client';
import { useEffect, useMemo } from 'react';
import { type CardData, type CardMeta, type CardModuleInfo, sampleCard } from '../kit';
import { CatchHeart, LoveTest, Vending } from '../crazyLove/games';
import { Finale, HeartLock, SecretLetter } from '../crazyLove/finale';
import { Contract, Opening, Question } from '../crazyLove/screens';
import { Backdrop, art } from '../crazyLove/parts';
import type { DesignProps } from '../Card';
import { Journey } from '../journey/Journey';
import { boardOf, copy } from '../party/kit';
const modules: CardModuleInfo[] = [
  { key: 'loveTest', label: 'Đo Độ Hợp Nhau', note: '5 câu hỏi vui, chấm phần trăm kèm lời bình' },
  { key: 'vending', label: 'Máy Gắp Quà Tình Yêu', note: 'Gắp trúng món quà bạn tự đặt' },
  { key: 'catchHeart', label: 'Bắt Trái Tim', note: 'Mỗi trái tim giấu một lời nhắn, tim vàng mở lá thư bí mật' },
];
const plain = (value: string) => value.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCrazyLove.css',
  bodyClass: 'ValentineCrazyLove',
  product: 'valentine',
  modules,
  lock: true,
  ...copy([
    ['Greeting', 'Tiêu Đề Mở Đầu', 'YOU HAVE A SPECIAL MESSAGE!'],
    ['T1', 'Dòng Dưới Tiêu Đề', 'Bạn có một bức thư đặc biệt!'],
    ['T2', 'Lời Nhắc Mở Thư', 'Chạm vào phong thư để mở'],
    ['T3', 'Lời Khi Thư Mở', 'Có một người đang muốn hỏi bạn điều này...'],
    ['T4', 'Chữ Sau Tên Người Nhận', 'ơi!'],
    ['T5', 'Câu Hỏi Valentine (Trước Tên Bạn)', 'Bạn có đồng ý làm Valentine của'],
    ['T6', 'Câu Hỏi Valentine (Sau Tên Bạn)', 'không?'],
    ['T7', 'Nút ĐỒNG Ý', 'ĐỒNG Ý ❤️'],
    ['T8', 'Nút KHÔNG', 'KHÔNG 😭'],
    ['T9', 'Chữ Đổi Trên Nút KHÔNG (Mỗi Dòng Một Câu)', 'Bạn chắc chưa?\nNỡ lòng nào?'],
    ['T10', 'Lời Gấu Năn Nỉ (Mỗi Dòng Một Câu)', 'Ơ kìa, trượt tay hả?\nNút đó mắc cỡ, trốn rồi!\nTeo nhỏ rồi còn bấm gì nữa...\nBấm nhầm đúng không?\nTim gấu rớt cái bịch luôn.\nThôi mà, suy nghĩ lại đi 🥺'],
    ['T11', 'Dòng Nhỏ Dưới Nút', 'Nút KHÔNG sẽ không đứng yên đâu nhé!'],
    ['T12', 'Lời Khi Được Đồng Ý', 'BIẾT NGAY LÀ BẠN SẼ ĐỒNG Ý MÀ! ❤️'],
    ['T13', 'Tên Hợp Đồng', 'HỢP ĐỒNG YÊU ĐƯƠNG'],
    ['T14', 'Dòng Mở Đầu Hợp Đồng', 'Hai bên tự nguyện, vui vẻ và cùng thống nhất:'],
    ['T15', 'Điều Khoản (Mỗi Dòng Một Điều)', 'Phải nhận tin nhắn chúc ngủ ngon.\nKhông được giận nhau quá lâu.\nPhải dành thời gian cho nhau.\nCó trách nhiệm tạo niềm vui cho đối phương.\nLuôn thành thật và tôn trọng nhau.'],
    ['T16', 'Nút Ký', 'KÝ HỢP ĐỒNG'],
    ['T17', 'Nút Đọc Lại', 'ĐỌC LẠI ĐIỀU KHOẢN'],
    ['T18', 'Chữ Trên Con Dấu', 'ĐÃ KÝ KẾT THÀNH CÔNG'],
    ['T19', 'Nút Sau Khi Ký', 'Đi tiếp nào'],
    ['T20', 'Đo Độ Hợp: Tiêu Đề', 'LOVE TEST'],
    ['T21', 'Đo Độ Hợp: Dòng Phụ', 'Hai đứa mình hợp nhau cỡ nào?'],
    ['T22', 'Câu Hỏi 1 (Dòng Đầu Là Câu Hỏi, Dòng Sau Là Đáp Án)', 'Ai nhắn tin trước nhiều hơn?\nMình chứ ai\nNgười ấy\nHai đứa nhắn cùng lúc'],
    ['T23', 'Câu Hỏi 2', 'Giận nhau thì sao?\nÔm một cái là hết\nĐi ăn rồi tính\nGiận chưa kịp đã làm lành'],
    ['T24', 'Câu Hỏi 3', 'Ai hay nói "ăn gì cũng được"?\nMình\nNgười ấy\nCả hai, nên lần nào cũng đói'],
    ['T25', 'Câu Hỏi 4', 'Buổi hẹn lý tưởng là...\nDạo phố ăn vặt\nỞ nhà xem phim\nĐâu cũng được, miễn có nhau'],
    ['T26', 'Câu Hỏi 5', 'Nhớ nhau thì làm gì?\nGọi liền\nXem lại ảnh cũ\nChạy qua gặp luôn'],
    ['T27', 'Lời Lúc Đang Đo (Mỗi Dòng Một Câu)', 'Đang đo nhịp tim...\nĐang hỏi ý kiến gấu...\nMáy nóng quá, ngọt quá tải!'],
    ['T28', 'Kết Quả', 'SINH RA LÀ DÀNH CHO NHAU'],
    ['T29', 'Lời Bình Kết Quả (Mỗi Dòng Một Câu)', 'Không cần kiểm tra nữa, kết quả đã quá rõ ràng!\nMáy đo xin nghỉ hưu vì chưa thấy ai hợp thế này.\nPhần còn thiếu là do hôm nay chưa ôm nhau.\nTỉ lệ này đủ để giành ăn cả đời.'],
    ['T30', 'Đo Độ Hợp: Nút Đi Tiếp', 'Biết mà, đi tiếp thôi'],
    ['T31', 'Máy Gắp: Tiêu Đề', 'MÁY GẮP YÊU THƯƠNG'],
    ['T32', 'Máy Gắp: Dòng Phụ', 'Gắp trúng gì là được nhận thật đó!'],
    ['T33', 'Máy Gắp: Nút Gắp', 'GẮP QUÀ'],
    ['T34', 'Quà Trong Máy (Mỗi Dòng Một Món)', 'Một cái ôm thật lâu\nMột bó hoa bất ngờ\nMột hộp sô-cô-la to đùng\nMột lá thư viết tay\nMột buổi hẹn, bạn chọn chỗ\nMột điều ước, mình lo hết'],
    ['T35', 'Máy Gắp: Lời Trúng Quà', 'Bạn gắp trúng'],
    ['T36', 'Máy Gắp: Nút Đi Tiếp', 'Nhận quà, đi tiếp'],
    ['T37', 'Bắt Tim: Tiêu Đề', 'BẮT LẤY TRÁI TIM'],
    ['T38', 'Bắt Tim: Dòng Phụ', 'Mỗi trái tim giấu một điều mình muốn nói'],
    ['T39', 'Lời Trong Trái Tim (Mỗi Dòng Một Câu)', 'Bạn cười là mình quên hết mệt.\nNgày nào có bạn cũng là ngày đẹp trời.\nMình thích cả lúc bạn cằn nhằn.\nỞ cạnh bạn, mình được là chính mình.\nMình vẫn giữ tin nhắn đầu tiên của tụi mình.'],
    ['T40', 'Lời Khi Chạm Tim Vàng', 'Trái tim vàng giữ một lá thư bí mật...'],
    ['T41', 'Khóa Tim: Câu Hỏi', 'Muốn mở bí mật của mình không?'],
    ['T42', 'Khóa Tim: Chữ Trong Ô Nhập', 'Nhập mật khẩu'],
    ['T43', 'Khóa Tim: Nút Mở', 'MỞ KHÓA'],
    ['T44', 'Lời Khi Nhập Sai (Mỗi Dòng Một Câu)', 'Sai rồi! Người yêu mà quên hả?\nỔ khóa đang giận bạn đó nha.\nThử lại đi, gấu tin bạn mà!'],
    ['T45', 'Khóa Tim: Chữ Gợi Ý', 'Gợi ý'],
    ['T46', 'Nút Mở Khi Không Đặt Mật Khẩu', 'Dùng chìa khóa vàng'],
    ['T47', 'Tiêu Đề Lá Thư', 'Lá thư bí mật'],
    ['T48', 'Lời Chào Đầu Thư', 'Gửi'],
    ['T49', 'Lời Kết Thư', 'Thương bạn thật nhiều,'],
    ['T50', 'Nút Sau Lá Thư', 'Còn một điều nữa'],
    ['T51', 'Tiêu Đề Màn Cuối', "HAPPY VALENTINE'S DAY"],
    ['T52', 'Lời Chúc Cuối', 'Cảm ơn vì đã xuất hiện trong thế giới của mình.\nMong rằng chúng ta sẽ còn có thật nhiều ngày Valentine cùng nhau.'],
    ['T53', 'Nút Xem Lại', 'Xem lại thiệp'],
    ['T54', 'Nút Cảm Ơn', 'Gửi lời cảm ơn'],
    ['T55', 'Nút Chia Sẻ', 'Chia sẻ thiệp'],
    ['T56', 'Lời Cảm Ơn Có Sẵn (Mỗi Dòng Một Câu)', 'Cảm ơn vì tấm thiệp dễ thương nhất trần đời! ❤️\nMình cũng thương bạn nhiều lắm!\nHợp đồng ký rồi, không được hủy đâu nha!'],
    ['T57', 'Chữ Trước Số Ngày Bên Nhau', 'Mình đã bên nhau'],
  ]),
  sample: () =>
    sampleCard('valentine', {
      sender: 'Minh Khoa',
      recipient: 'Linh Chi',
      message: 'Mình đã viết đi viết lại lá thư này mấy lần, vì lần nào cũng thấy chữ không đủ.\n\nCảm ơn bạn đã cười với mấy câu đùa dở của mình, đã đợi mình những hôm kẹt xe, và đã ở đó cả những ngày mình chẳng nói được gì.\n\nMình không hứa ngày nào cũng hoàn hảo. Mình chỉ hứa ngày nào cũng chọn bạn.',
      togetherSince: '2024-02-14',
      shots: ['photo1', 'photo2', 'photo3'].map((name) => ({ ID: name, src: art(name), caption: '' })),
      lock: { hint: 'Valentine là ngày mấy? (ngày/tháng)', open: async (answer) => ['1402', '142', '14thang2'].includes(plain(answer)) },
    }),
};
const games = { loveTest: LoveTest, vending: Vending, catchHeart: CatchHeart };
const parts = [
  { name: 'Phong Thư', view: Opening },
  { name: 'Câu Hỏi', view: Question },
  { name: 'Hợp Đồng', view: Contract },
  { name: 'Đo Độ Hợp Nhau', view: games.loveTest, module: 'loveTest' },
  { name: 'Máy Gắp Quà', view: games.vending, module: 'vending' },
  { name: 'Bắt Trái Tim', view: games.catchHeart, module: 'catchHeart' },
  { name: 'Khóa Trái Tim', view: HeartLock },
  { name: 'Lá Thư', view: SecretLetter },
  { name: 'Màn Cuối', view: Finale },
];
const chosen = (data: CardData | null) => parts.filter(({ module }) => !module || (data?.modules ?? modules.map(({ key }) => key)).includes(module));
// Tải trước hình của các màn sau để lúc chuyển màn không bị trống
const ahead = ['cheerBody', 'cheerHead', 'cheerArms', 'pleadBody', 'pleadHead', 'pleadShut', 'pleadArms', 'heartGold', 'pen', 'stamp', 'machineRoom', 'machineShell', 'machineClaw', 'lockHeart', 'lockBody', 'shackle', 'key', 'hugBody', 'hugHead', 'hugArms'];
export default function ValentineCrazyLove({ data }: DesignProps) {
  const picked = (data?.modules ?? []).join() + (data?.modules ? '' : 'all');
  const { screens, board } = useMemo(() => {
    const list = chosen(data);
    return { screens: list.map(({ view }) => view), board: boardOf(list) };
  }, [picked]);
  useEffect(() => {
    if (data?.edit) return;
    const timer = window.setTimeout(() => ahead.forEach((name) => Object.assign(new Image(), { src: art(name) })), 1200);
    return () => window.clearTimeout(timer);
  }, [data?.edit]);
  return <Journey data={data} meta={meta} screens={screens} board={board} backdrop={<Backdrop />} />;
}
