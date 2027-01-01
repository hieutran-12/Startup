import { type Prices, costText } from '@/app/_lib/prices';
import { referralRules } from '@/app/_lib/referral';
import { creditText } from '@/app/account/packs';
import { loadPrices } from '@/app/_lib/loadPrices';
import styles from '../guide/page.module.css';
import { pageMeta } from '@/app/_lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = pageMeta('/terms', 'Điều Khoản Sử Dụng', 'Điều Khoản Sử Dụng Dịch Vụ Thiệp Cưới Online Vows');
const updatedDate = '29.12.2026';
const sectionsOf = ({ costs, secondWedding }: Prices) => [
  {
    title: 'Chấp Nhận Điều Khoản',
    body: [
      'Khi Tạo Tài Khoản Hoặc Sử Dụng Vows, Bạn Đồng Ý Với Các Điều Khoản Dưới Đây. Nếu Bạn Không Đồng Ý, Vui Lòng Ngừng Sử Dụng Dịch Vụ',
      'Vows Là Dịch Vụ Giúp Bạn Tạo Thiệp Cưới, Thiệp Sinh Nhật & Thiệp Chúc Mừng Trực Tuyến, Gửi Cho Người Nhận Bằng 1 Đường Dẫn. Chúng Tôi Có Thể Cập Nhật Điều Khoản Theo Thời Gian, Phiên Bản Mới Có Hiệu Lực Từ Ngày Đăng Trên Trang Này',
    ],
  },
  {
    title: 'Tài Khoản Của Bạn',
    body: [
      'Bạn Cần Cung Cấp Thông Tin Chính Xác Khi Đăng Ký & Tự Bảo Mật Mật Khẩu Của Mình. Mọi Hoạt Động Diễn Ra Dưới Tài Khoản Của Bạn Được Xem Là Do Bạn Thực Hiện',
      'Mỗi Người Nên Dùng 1 Tài Khoản Cho Nhu Cầu Của Mình. Nếu Phát Hiện Tài Khoản Bị Truy Cập Trái Phép, Hãy Báo Cho Chúng Tôi Sớm Nhất Có Thể',
    ],
  },
  {
    title: 'Nội Dung Bạn Đăng Tải',
    body: [
      'Ảnh, Văn Bản, Thông Tin Sự Kiện & Các Nội Dung Khác Trên Thiệp Vẫn Thuộc Về Bạn. Bạn Cho Phép Vows Lưu Trữ & Hiển Thị Những Nội Dung Đó Để Vận Hành Tấm Thiệp Của Bạn',
      'Bạn Chịu Trách Nhiệm Rằng Mình Có Quyền Sử Dụng Mọi Nội Dung Đã Đăng, Bao Gồm Hình Ảnh Có Người Khác & Nhạc Nền. Chúng Tôi Có Thể Gỡ Nội Dung Vi Phạm Pháp Luật Hoặc Xâm Phạm Quyền Của Người Khác',
    ],
  },
  {
    title: 'Thời Hạn Thiệp',
    body: [
      'Mỗi thiệp đã đăng có hiệu lực 12 tháng sau ngày cưới với thiệp cưới & 6 tháng kể từ lần đăng đầu tiên với các thiệp khác. Thiệp cưới đăng sau ngày cưới được tính từ lần đăng đầu tiên; ngày cưới dùng để tính thời hạn không quá 24 tháng kể từ lần đăng đầu tiên. Hết thời hạn này, thiệp cùng toàn bộ ảnh, nhạc & thông tin trên thiệp sẽ tự động bị xóa vĩnh viễn & không thể khôi phục. Ngày hết hạn luôn hiện ở trang sửa thiệp & danh sách thiệp của bạn',
      'Chúng tôi gửi email nhắc trước khi thiệp hết hạn khoảng 30 ngày & 7 ngày. Nếu muốn giữ thiệp vĩnh viễn, hãy liên hệ chúng tôi trước ngày hết hạn',
      'Gỡ Đăng Rồi Đăng Lại Không Kéo Dài Thời Hạn. Thiệp Chưa Từng Đăng Không Bị Xóa Theo Quy Định Này',
    ],
  },
  {
    title: 'Hành Vi Không Được Phép',
    body: ['Để Giữ Dịch Vụ An Toàn Cho Mọi Người, Bạn Không Được:'],
    points: [
      'Đăng Nội Dung Trái Pháp Luật, Lừa Đảo, Quấy Rối Hoặc Xúc Phạm Người Khác',
      'Cố Tình Truy Cập Trái Phép, Làm Gián Đoạn Hoặc Dò Quét Hệ Thống',
      'Dùng Dịch Vụ Để Gửi Thư Rác Hoặc Quảng Cáo Không Liên Quan',
      'Giả Mạo Danh Tính Của Cá Nhân Hoặc Tổ Chức Khác',
    ],
  },
  {
    title: 'Số Dư & Thanh Toán',
    body: [
      `Bạn tạo & xem thử thiệp miễn phí. Để đăng thiệp công khai không watermark, bạn trả phí cho mỗi thiệp, trừ vào số dư 1 lần khi đăng lần đầu: ${costText(costs)}. Mỗi thiệp dành cho đúng người được ghi trên thiệp: từ lần đăng đầu, họ tên & tên gọi của cô dâu, chú rể, của người được mừng sinh nhật, hoặc tên người gửi & người nhận được khóa & không thể đổi. Số dư được nạp theo gói nêu ở trang bảng giá hoặc nạp đúng phần còn thiếu khi đăng thiệp, thanh toán bằng chuyển khoản ngân hàng & không hết hạn`,
      'Số dư chỉ dùng để đăng thiệp trên Vows & hiện bằng đồng. Một số gói được tặng thêm, số dư nhận được luôn hiện trước khi bạn thanh toán. Đơn vị vàng dùng trước đây nay hiện thẳng bằng đồng, 1 vàng là 100đ, giá trị số dư của bạn không đổi',
      `Thiệp cưới thứ hai chỉ dùng ${creditText(secondWedding)} khi đăng bằng cùng tài khoản, có đúng họ tên cô dâu & chú rể như thiệp đầu, & thiệp đầu đã đăng, còn hiệu lực. Mỗi đám cưới được áp dụng một lần`,
      `Mã giới thiệu chỉ nhập được khi đăng ký, mỗi tài khoản một lần, giảm ${referralRules.discount}% thiệp cưới đầu tiên. Người giới thiệu nhận thưởng bằng ${referralRules.first}% số tiền bạn bè thực trả cho thiệp cưới đầu tiên & ${referralRules.second}% cho thiệp cưới thứ hai. Phần được tặng không tính vào số tiền thực trả`,
      `Tiền thưởng chờ ${referralRules.holdDays} ngày rồi mới vào ví. Khoản thưởng bị hủy nếu đơn được hoàn tiền hoặc có dấu hiệu tự giới thiệu chính mình`,
      `Chỉ tiền thưởng giới thiệu đã vào ví mới rút được, mỗi lần từ ${creditText(referralRules.minWithdrawal)}. Khi đăng thiệp, phần tự nạp & phần được tặng được dùng trước, tiền thưởng dùng sau cùng. Chúng tôi kiểm tra & chuyển khoản thủ công; nếu từ chối, tiền được trả lại ví kèm lý do. Bạn chịu trách nhiệm về thông tin tài khoản nhận tiền đã nhập`,
      'Mỗi đơn nạp tiền có mã riêng & hiệu lực 24 giờ. Hãy chuyển khoản đúng số tiền & ghi đúng mã đơn trong nội dung để số dư được cộng tự động. Nếu chuyển thiếu, sai nội dung hoặc chuyển trùng, hãy liên hệ chúng tôi kèm biên lai để được xử lý',
      'Phí đăng thiệp không được hoàn lại, kể cả khi bạn gỡ đăng hoặc xóa thiệp. Phần tự nạp & phần được tặng chỉ dùng để đăng thiệp, không rút ra thành tiền',
      'Chúng tôi có thể điều chỉnh giá gói, thay đổi sẽ được thông báo trước khi áp dụng & không ảnh hưởng đến số dư bạn đã nạp',
    ],
  },
  {
    title: 'Giới Hạn Trách Nhiệm',
    body: [
      'Chúng Tôi Cố Gắng Giữ Dịch Vụ Hoạt Động Ổn Định, Nhưng Không Thể Cam Kết Không Bao Giờ Gián Đoạn Hay Không Có Lỗi. Vows Không Chịu Trách Nhiệm Cho Thiệt Hại Gián Tiếp Phát Sinh Từ Việc Sử Dụng Hoặc Không Thể Sử Dụng Dịch Vụ, Trong Phạm Vi Pháp Luật Cho Phép',
      'Bạn Nên Giữ Bản Sao Các Ảnh & Thông Tin Quan Trọng Của Mình',
    ],
  },
  {
    title: 'Chấm Dứt Sử Dụng',
    body: [
      'Bạn Có Thể Ngừng Dùng Dịch Vụ Bất Cứ Lúc Nào. Chúng Tôi Có Thể Tạm Khóa Hoặc Chấm Dứt Tài Khoản Vi Phạm Điều Khoản Này, Kèm Thông Báo Khi Có Thể',
    ],
  },
  {
    title: 'Liên Hệ',
    body: ['Nếu Có Thắc Mắc Về Điều Khoản, Bạn Có Thể Gửi Câu Hỏi Qua Trang Liên Hệ'],
  },
];
export default async function TermsPage() {
  const sections = sectionsOf(await loadPrices());
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Pháp Lý
        </p>
        <h1 className={styles.title}>
          Điều Khoản <em>Sử Dụng</em>
        </h1>
        <p className={styles.lead}>Cập Nhật Lần Cuối Ngày {updatedDate}</p>
      </header>
      <article className={styles.article}>
        {sections.map((s, i) => (
          <section key={s.title} className={styles.section}>
            <span className={styles.num} aria-hidden="true">{i + 1}</span>
            <div>
              <h2 className={styles.h2}>{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className={styles.p}>{p}</p>
              ))}
              {s.points && (
                <ul className={styles.points}>
                  {s.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </article>
      <p className={styles.p}>
        Xem Thêm <Link href="/privacy">Chính Sách Bảo Mật</Link> Để Biết Cách Chúng Tôi Xử Lý Dữ Liệu Của Bạn
      </p>
    </div>
  );
}