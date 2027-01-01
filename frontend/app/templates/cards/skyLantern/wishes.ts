export type WishKey = 'peace' | 'health' | 'wealth' | 'love' | 'study' | 'reunion';
export type Wish = { key: WishKey; name: string; short: string; reply: string; blessing: string };
export const wishes: Wish[] = [
  { key: 'peace', name: 'Bình An', short: 'An', reply: 'Bình an là quý nhất. Dê cũng chọn thẻ này ba năm liền rồi đấy.', blessing: 'Mong mỗi ngày của bạn đều nhẹ như mặt sông lúc gió lặng, đi đâu cũng có đèn soi đường về.' },
  { key: 'health', name: 'Sức Khỏe', short: 'Khỏe', reply: 'Khỏe thì ăn Tết mới ngon. Nhớ ngủ sớm phụ dê một tay nhé!', blessing: 'Mong bạn ăn ngon, ngủ sâu, chân tay dẻo dai, leo năm tầng cầu thang mà vẫn còn hơi để cười.' },
  { key: 'wealth', name: 'Tài Lộc', short: 'Lộc', reply: 'Chọn khéo ghê. Dê sẽ buộc thẻ này thật chặt cho khỏi rơi.', blessing: 'Mong lộc tới như nước sông về bến, túi luôn rủng rỉnh và lòng lúc nào cũng dư dả.' },
  { key: 'love', name: 'Duyên Lành', short: 'Duyên', reply: 'Ôi, dê đỏ mặt rồi. Để dê thả chiếc này bay cao nhất!', blessing: 'Mong bạn được thương đúng cách. Người cũ thêm gắn bó, người mới tới thật đúng lúc.' },
  { key: 'study', name: 'Học Hành', short: 'Tài', reply: 'Chăm quá! Dê chỉ học được mỗi bài đếm cỏ thôi.', blessing: 'Mong chữ nghĩa vào đầu nhẹ nhàng, thi đâu trúng đó, việc khó tới tay cũng thành quen.' },
  { key: 'reunion', name: 'Sum Vầy', short: 'Vầy', reply: 'Nhà đông mới vui. Dê xin một chỗ gần đĩa mứt nhé!', blessing: 'Mong bữa cơm nào cũng đủ mặt, ấm trà nào cũng có người ngồi cùng, đi xa mấy cũng kịp về.' },
];
export const wishOf = (key: string | null) => wishes.find((wish) => wish.key === key) ?? null;
export const treats = ['Lộc Ăn Hoài Không Béo', 'Lộc Ngủ Đủ Giấc', 'Lộc Tiền Về Đều Đều', 'Lộc Gặp Người Dễ Thương', 'Lộc Việc Gì Cũng Kịp', 'Lộc Cười Cả Ngày'];