import styles from '../guide/page.module.css';
import { pageMeta } from '@/app/_lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = pageMeta('/privacy', 'Chính Sách Bảo Mật', 'Cách Vows Thu Thập, Sử Dụng & Bảo Vệ Dữ Liệu Của Bạn & Khách Mời');
const updatedDate = '24.12.2026';
const sections = [
  {
    title: 'Dữ Liệu Chúng Tôi Thu Thập',
    body: ['Chúng Tôi Chỉ Thu Thập Những Gì Cần Để Vận Hành Dịch Vụ:'],
    points: [
      'Thông Tin Tài Khoản: Tên Đăng Nhập, Email & Mật Khẩu Đã Được Mã Hóa, Hoặc Email Từ Tài Khoản Google Nếu Bạn Chọn Đăng Nhập Bằng Google',
      'Nội Dung Thiệp: Thông Tin Cô Dâu & Chú Rể, Sự Kiện, Ảnh, Lời Mời & Các Thông Tin Bạn Tự Nhập',
      'Thông Tin Giao Dịch Khi Bạn Mua V: Mã Đơn, Số Tiền & Thời Điểm Thanh Toán',
      'Dữ Liệu Kỹ Thuật Cơ Bản Như Loại Trình Duyệt & Nhật Ký Truy Cập Để Giữ Hệ Thống An Toàn & Đếm Lượt Truy Cập Mỗi Ngày',
      'Địa Chỉ Mạng (IP) Của Bạn, Lưu Nguyên Dạng & Không Mã Hóa, Để Giới Hạn Số Lượt Thao Tác Như Truy Cập Trang, Xem Thiệp, Đăng Ký & Đăng Nhập. Dữ Liệu Này Hết Hạn Sau Tối Đa Khoảng 1 Giờ, Rồi Được Hệ Thống Tự Động Xóa, Thường Trong Vòng Vài Ngày',
      'Một Mã Tạo Từ Địa Chỉ Mạng & Đổi Mỗi Ngày, Để Đếm Số Người Truy Cập. Mã Này Hết Hạn Sau 2 Ngày, Rồi Cũng Được Tự Động Xóa',
    ],
  },
  {
    title: 'Cách Chúng Tôi Sử Dụng Dữ Liệu',
    body: [
      'Dữ Liệu Được Dùng Để Tạo & Hiển Thị Thiệp, Cho Phép Bạn Đăng Nhập, Gửi Mã Xác Nhận Qua Email, Ghi Nhận V Đã Mua, Cải Thiện Dịch Vụ & Phát Hiện Hành Vi Lạm Dụng',
      'Chúng Tôi Không Bán Dữ Liệu Cá Nhân Của Bạn Hoặc Của Khách Mời Cho Bên Thứ Ba',
    ],
  },
  {
    title: 'Ai Có Thể Xem Thiệp Của Bạn',
    body: [
      'Thiệp Chỉ Được Mở Công Khai Khi Bạn Đã Xuất Bản, & Chỉ Những Ai Có Đường Dẫn Mới Truy Cập Được. Hãy Cân Nhắc Trước Khi Chia Sẻ Đường Dẫn Rộng Rãi, Vì Thiệp Có Tên, Ảnh & Địa Điểm Tổ Chức',
      'Bạn Có Thể Gỡ Xuất Bản Thiệp Bất Cứ Lúc Nào Để Ngừng Hiển Thị Công Khai',
    ],
  },
  {
    title: 'Chia Sẻ Với Bên Thứ Ba',
    body: [
      'Chúng Tôi Dùng Một Số Nhà Cung Cấp Hạ Tầng Để Lưu Trữ Dữ Liệu & Ảnh, Gmail Để Gửi Mã Xác Nhận, SePay Để Xác Nhận Chuyển Khoản & Dịch Vụ Đăng Nhập Của Google Khi Bạn Chọn Dùng. Các Bên Này Chỉ Nhận Dữ Liệu Cần Thiết Để Thực Hiện Nhiệm Vụ Của Họ. Ngoài Ra Chúng Tôi Chỉ Cung Cấp Dữ Liệu Khi Có Yêu Cầu Hợp Pháp Từ Cơ Quan Có Thẩm Quyền',
    ],
  },
  {
    title: 'Lưu Trữ & Bảo Vệ',
    body: [
      'Thiệp Đã Đăng Cùng Ảnh & Nhạc Được Lưu 6 Tháng Kể Từ Lần Đăng Đầu, Sau Đó Tự Động Bị Xóa Vĩnh Viễn',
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