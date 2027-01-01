import styles from '../guide/page.module.css';
import { pageMeta } from '@/app/_lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = pageMeta('/privacy', 'Chính Sách Bảo Mật', 'Cách Vows Thu Thập, Sử Dụng & Bảo Vệ Dữ Liệu Của Bạn & Khách Mời');
const updatedDate = '29.12.2026';
const sections = [
  {
    title: 'Dữ Liệu Chúng Tôi Thu Thập',
    body: ['Chúng Tôi Chỉ Thu Thập Những Gì Cần Để Vận Hành Dịch Vụ:'],
    points: [
      'Thông Tin Tài Khoản: Tên Đăng Nhập, Email & Mật Khẩu Đã Được Mã Hóa, Hoặc Email Từ Tài Khoản Google Nếu Bạn Chọn Đăng Nhập Bằng Google',
      'Nội Dung Thiệp: Thông Tin Cô Dâu & Chú Rể, Sự Kiện, Ảnh, Lời Mời & Các Thông Tin Bạn Tự Nhập',
      'Số tài khoản nhận mừng cưới bạn tự điền: ngân hàng, số tài khoản & tên chủ tài khoản. Thông tin này hiện trên thiệp để khách quét mã, tiền đi thẳng vào tài khoản của bạn & không qua Vows',
      'Những Gì Khách Gửi Trên Thiệp: Tên, Báo Sẽ Đến Hay Không, Số Người Đi Cùng & Lời Chúc',
      'Thông Tin Giao Dịch Khi Bạn Nạp Tiền: Mã Đơn, Số Tiền & Thời Điểm Thanh Toán',
      'Tên Ngân Hàng, Số Tài Khoản & Tên Chủ Tài Khoản Khi Bạn Rút Tiền Thưởng, Chỉ Dùng Để Chuyển Khoản & Đối Soát',
      'Dữ Liệu Kỹ Thuật Cơ Bản Như Loại Trình Duyệt & Nhật Ký Truy Cập Để Giữ Hệ Thống An Toàn & Đếm Lượt Truy Cập Mỗi Ngày',
      'Địa Chỉ Mạng (IP) Của Bạn, Lưu Nguyên Dạng & Không Mã Hóa, Để Giới Hạn Số Lượt Thao Tác Như Truy Cập Trang, Xem Thiệp, Đăng Ký & Đăng Nhập. Dữ Liệu Này Hết Hạn Sau Tối Đa Khoảng 1 Giờ, Rồi Được Hệ Thống Tự Động Xóa, Thường Trong Vòng Vài Ngày',
      'Một Mã Tạo Từ Địa Chỉ Mạng & Đổi Mỗi Ngày, Để Đếm Số Người Truy Cập. Mã Này Hết Hạn Sau 2 Ngày, Rồi Cũng Được Tự Động Xóa',
    ],
  },
  {
    title: 'Cách Chúng Tôi Sử Dụng Dữ Liệu',
    body: [
      'Dữ liệu được dùng để tạo & hiển thị thiệp, cho phép bạn đăng nhập, gửi mã xác nhận qua email, ghi nhận số dư đã nạp, cải thiện dịch vụ & phát hiện hành vi lạm dụng',
      'Chúng Tôi Không Bán Dữ Liệu Cá Nhân Của Bạn Hoặc Của Khách Mời Cho Bên Thứ Ba',
    ],
  },
  {
    title: 'Ai Có Thể Xem Thiệp Của Bạn',
    body: [
      'Thiệp Chỉ Được Mở Công Khai Khi Bạn Đã Xuất Bản, & Chỉ Những Ai Có Đường Dẫn Mới Truy Cập Được. Hãy Cân Nhắc Trước Khi Chia Sẻ Đường Dẫn Rộng Rãi, Vì Thiệp Có Tên, Ảnh & Địa Điểm Tổ Chức',
      'Khi khách ghi vào sổ lưu bút, tên, lời chúc & dấu sẽ đến hiện trên thiệp cho mọi người có đường dẫn; số người đi cùng chỉ chủ thiệp xem được. Chủ thiệp có thể ẩn hoặc xóa bất cứ lúc nào. Mẫu có sẵn phần xác nhận tham dự riêng thì câu trả lời ở đó chỉ chủ thiệp xem được',
      'Bạn Có Thể Gỡ Xuất Bản Thiệp Bất Cứ Lúc Nào Để Ngừng Hiển Thị Công Khai',
    ],
  },
  {
    title: 'Chia Sẻ Với Bên Thứ Ba',
    body: [
      'Chúng tôi dùng một số nhà cung cấp hạ tầng để lưu trữ dữ liệu & ảnh, Gmail để gửi mã xác nhận, nhắc thiệp sắp hết hạn & báo cho chủ thiệp tên, câu trả lời & lời chúc của khách, SePay để xác nhận chuyển khoản & dịch vụ đăng nhập của Google khi bạn chọn dùng. Các bên này chỉ nhận dữ liệu cần thiết để thực hiện nhiệm vụ của họ. Ngoài ra chúng tôi chỉ cung cấp dữ liệu khi có yêu cầu hợp pháp từ cơ quan có thẩm quyền',
      'Thiệp dùng nhạc từ YouTube sẽ tải trình phát của YouTube khi bạn mở, nên YouTube có thể nhận địa chỉ mạng & dữ liệu trình duyệt của bạn',
    ],
  },
  {
    title: 'Lưu Trữ & Bảo Vệ',
    body: [
      'Thiệp đã đăng cùng ảnh & nhạc được lưu 12 tháng sau ngày cưới với thiệp cưới & 6 tháng kể từ lần đăng đầu với các thiệp khác, sau đó tự động bị xóa vĩnh viễn, trừ khi bạn đã liên hệ để giữ lại',
      'Câu Trả Lời & Lời Chúc Của Khách Bị Xóa Cùng Lúc Với Thiệp',
      'Mật Khẩu Được Lưu Dưới Dạng Mã Hóa Một Chiều. Kết Nối Đến Dịch Vụ Được Bảo Vệ Bằng HTTPS. Dù Vậy Không Hệ Thống Nào An Toàn Tuyệt Đối, Nên Hãy Dùng Mật Khẩu Mạnh & Không Dùng Chung Với Nơi Khác',
    ],
  },
  {
    title: 'Quyền Của Bạn',
    body: [
      'Bạn Có Thể Xem & Chỉnh Sửa Nội Dung Thiệp Của Mình Bất Cứ Lúc Nào Trong Trang Quản Lý. Nếu Muốn Xóa Tài Khoản Hoặc Dữ Liệu, Hoặc Có Câu Hỏi Về Dữ Liệu Của Mình, Hãy Liên Hệ Chúng Tôi & Chúng Tôi Sẽ Phản Hồi Trong Thời Gian Hợp Lý',
    ],
  },
  {
    title: 'Thay Đổi Chính Sách',
    body: [
      'Khi Chính Sách Thay Đổi, Chúng Tôi Sẽ Cập Nhật Ngày Ở Đầu Trang Này. Với Thay Đổi Quan Trọng, Chúng Tôi Sẽ Thông Báo Rõ Ràng Hơn',
    ],
  },
];
export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Pháp Lý
        </p>
        <h1 className={styles.title}>
          Chính Sách <em>Bảo Mật</em>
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
        Xem Thêm <Link href="/terms">Điều Khoản Sử Dụng</Link>.
      </p>
    </div>
  );
}