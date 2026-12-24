import { type Prices, costText } from '@/app/_lib/prices';
import { loadPrices } from '@/app/_lib/loadPrices';
import styles from '../guide/page.module.css';
import { pageMeta } from '@/app/_lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = pageMeta('/terms', 'Điều Khoản Sử Dụng', 'Điều Khoản Sử Dụng Dịch Vụ Thiệp Cưới Online Vows');
const updatedDate = '14.12.2026';
const sectionsOf = (costs: Prices['costs']) => [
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
      'Mỗi Thiệp Đã Đăng Có Hiệu Lực 6 Tháng Kể Từ Lần Đăng Đầu Tiên. Hết Thời Hạn Này, Thiệp Cùng Toàn Bộ Ảnh, Nhạc & Thông Tin Trên Thiệp Sẽ Tự Động Bị Xóa Vĩnh Viễn & Không Thể Khôi Phục. Ngày Hết Hạn Luôn Hiện Ở Trang Sửa Thiệp & Danh Sách Thiệp Của Bạn',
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
    title: 'V & Thanh Toán',
    body: [
      `Bạn Tạo & Xem Thử Thiệp Miễn Phí. Để Đăng Thiệp Công Khai Không Watermark, Bạn Dùng V Cho Mỗi Thiệp, Trừ 1 Lần Khi Đăng Lần Đầu: ${costText(costs)}. Mỗi Thiệp Dành Cho Đúng Người Được Ghi Trên Thiệp: Từ Lần Đăng Đầu, Họ Tên & Tên Gọi Của Cô Dâu, Chú Rể, Của Người Được Mừng Sinh Nhật, Hoặc Tên Người Gửi & Người Nhận Được Khóa & Không Thể Đổi. V Được Mua Theo Gói Nêu Ở Trang Bảng Giá, Thanh Toán Bằng Chuyển Khoản Ngân Hàng & Không Hết Hạn`,
      'Mỗi Đơn Mua V Có Mã Riêng & Hiệu Lực 24 Giờ. Hãy Chuyển Khoản Đúng Số Tiền & Ghi Đúng Mã Đơn Trong Nội Dung Để V Được Cộng Tự Động. Nếu Chuyển Thiếu, Sai Nội Dung Hoặc Chuyển Trùng, Hãy Liên Hệ Chúng Tôi Kèm Biên Lai Để Được Xử Lý',
      'V Đã Dùng Để Đăng Thiệp Không Được Hoàn Lại, Kể Cả Khi Bạn Gỡ Đăng Hoặc Xóa Thiệp. V Chưa Dùng Không Quy Đổi Thành Tiền',
      'Chúng Tôi Có Thể Điều Chỉnh Giá Gói, Thay Đổi Sẽ Được Thông Báo Trước Khi Áp Dụng & Không Ảnh Hưởng Đến V Bạn Đã Mua',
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
  const sections = sectionsOf((await loadPrices()).costs);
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