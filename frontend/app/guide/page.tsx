import { cardOccasions, galleryPhotos, joinWords, maxDressColors, retentionMonths } from '@/app/_lib/products';
import { JsonLd, articleGraph, pageMeta } from '@/app/_lib/seo';
import UI from '@/app/_components/shared.module.css';
import { loadPrices } from '@/app/_lib/loadPrices';
import type { Prices } from '@/app/_lib/prices';
import styles from './page.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
const guideTitle = 'Hướng Dẫn Tạo Thiệp Cưới Online';
const guideDescription = 'Hướng Dẫn Tạo Thiệp Cưới Online Trên Vows Từng Bước, Từ Tạo Tài Khoản Đến Gửi Thiệp Cho Khách Qua Zalo & Messenger';
export const metadata: Metadata = pageMeta('/guide', guideTitle, guideDescription);
type Section = { title: string; body: string[]; points?: string[] };
const intro = 'Vows Giúp Bạn Dựng 1 Tấm Thiệp Cưới Trực Tuyến & Gửi Cho Khách Mời Bằng 1 Đường Dẫn Duy Nhất. Hướng Dẫn Này Đi Qua Từng Bước, Từ Lúc Tạo Tài Khoản Đến Khi Thiệp Được Đăng & Chia Sẻ, Để Bạn Tự Tin Làm Xong Trong 1 Buổi Tối';
const sectionsOf = (costs: Prices['costs']): Section[] => [
  {
    title: 'Tạo Tài Khoản & Đăng Nhập',
    body: [
      'Bấm Đăng Nhập Ở Góc Trên Bên Phải, Sau Đó Chọn Đăng Ký Nếu Bạn Chưa Có Tài Khoản. Chọn Tên Đăng Nhập, Nhập Email Rồi Bấm Gửi Mã Để Nhận Mã Xác Nhận 6 Số, Đặt Mật Khẩu Là Xong. Bạn Cũng Có Thể Tiếp Tục Nhanh Với Tài Khoản Google',
      'Mật Khẩu Cần Có Ít Nhất 8 Ký Tự, Gồm Cả Chữ Hoa & Chữ Thường. Sau Khi Đăng Nhập, Mục Thiệp Của Tôi Sẽ Xuất Hiện Trên Thanh Điều Hướng Để Bạn Quay Lại Bất Cứ Lúc Nào',
    ],
  },
  {
    title: 'Tạo Thiệp Đầu Tiên',
    body: [
      'Bấm Tạo Thiệp, Chọn 1 Mẫu Bạn Thích Rồi Bấm Sửa Trực Tiếp Trên Mẫu Này. Thiệp Được Tạo Ngay Với Nội Dung Mẫu & Mở Thẳng Trang Chỉnh Sửa, Bạn Chỉ Việc Thay Bằng Thông Tin Của Mình',
    ],
    points: [
      'Tên Thiệp Chỉ Để Bạn Nhận Biết, Khách Mời Không Nhìn Thấy',
      'Vows Tự Tạo Một Đường Dẫn Ngắn Riêng Cho Thiệp, Bạn Chỉ Việc Sao Chép & Gửi',
      'Bạn Có Thể Đổi Sang Mẫu Khác Bất Cứ Lúc Nào Trong Phần Thông Tin Chung',
    ],
  },
  {
    title: 'Sửa Thẳng Trên Thiệp',
    body: [
      'Trang Chỉnh Sửa Hiện Tấm Thiệp Của Bạn Ngay Bên Cạnh Các Phần Thông Tin. Mỗi Chỗ Có Viền Trên Thiệp Đều Sửa Được: Chạm Vào Tên, Ngày Giờ, Địa Điểm, Lời Chúc Hoặc Ảnh Để Mở Đúng Ô Cần Sửa. Danh Sách Còn Thiếu Cho Biết Những Mục Phải Điền Trước Khi Đăng & Đưa Bạn Tới Từng Mục',
      'Phần Cô Dâu & Chú Rể Cho Phép Bạn Nhập Họ Tên, Tên Gọi Trên Thiệp, Thứ Tự Trong Gia Đình, Địa Chỉ & Thông Tin Cha Mẹ. Nếu Cần, Bạn Có Thể Đánh Dấu Cha Hoặc Mẹ Đã Khuất Bằng Chữ Cố',
      'Phần Lời Trên Thiệp Liệt Kê Mọi Dòng Chữ Của Mẫu Bạn Chọn. Ô Để Trống Sẽ Dùng Lời Mặc Định, Bạn Chỉ Cần Sửa Những Dòng Muốn Đổi. Thiệp Cập Nhật Ngay Khi Bạn Gõ',
    ],
  },
  {
    title: 'Thêm Sự Kiện & Chỉ Đường',
    body: [
      'Mỗi Buổi Lễ Hoặc Tiệc Là 1 Sự Kiện Riêng: Lễ Ăn Hỏi, Lễ Gia Tiên, Lễ Cưới Hay Tiệc Cưới. Bạn Chọn Loại Sự Kiện, Bên Tổ Chức, Ngày, Giờ Bắt Đầu, Tên Địa Điểm Cùng Địa Chỉ',
      'Bạn Có Thể Dán Link Google Maps Của Địa Điểm. Khách Mời Bấm Chỉ Đường Là Mở Được Ứng Dụng Bản Đồ; Không Có Link Thì Thiệp Tìm Theo Địa Chỉ',
    ],
  },
  {
    title: 'Thêm Ảnh, Album & Nhạc Nền',
    body: [
      `Phần Ảnh Chính & Nhạc Cho Phép Bạn Chọn Ảnh Bìa, Ảnh Chú Rể, Ảnh Cô Dâu & 1 Bản Nhạc Nền. Phần Album Ảnh Giúp Bạn Tải Tối Đa ${galleryPhotos} Ảnh & Kéo Thả Để Đổi Thứ Tự`,
      'Ảnh Nên Có Dung Lượng Vừa Phải Để Thiệp Mở Nhanh Trên Điện Thoại. Nếu Tải Lên Không Thành Công, Hãy Kiểm Tra Định Dạng & Dung Lượng Tệp Rồi Thử Lại',
    ],
  },
  {
    title: 'Lịch Trình & Trang Phục',
    body: [
      `Phần Lịch Trình Ngày Cưới Cho Bạn Liệt Kê Từng Mốc Giờ Như Đón Khách, Khai Tiệc, Cắt Bánh. Phần Trang Phục Cho Bạn Gợi Ý Tối Đa ${maxDressColors} Màu & 1 Dòng Ghi Chú Cho Khách`,
      'Không Điền Phần Nào Thì Thiệp Tự Ẩn Phần Đó, Nên Bạn Chỉ Cần Điền Những Gì Mình Muốn Khách Thấy',
    ],
  },
  {
    title: 'Đăng Thiệp & Chia Sẻ',
    body: [
      `Trước Khi Đăng, Bạn Xem Thử Thiệp Miễn Phí Với Watermark. Khi Đã Sẵn Sàng, Bấm Đăng Thiệp: Thiệp Cưới Cần Họ Tên Cô Dâu & Chú Rể Cùng Ít Nhất 1 Sự Kiện Có Ngày, Giờ & Địa Chỉ, & Lần Đăng Đầu Tiên Dùng ${costs.wedding} V. Từ Lần Đăng Đầu, Họ Tên & Tên Gọi Của Cô Dâu, Chú Rể Được Khóa Lại, Nên Hãy Kiểm Tra Kỹ Trước Khi Đăng. Sau Khi Đăng, Khung Chia Sẻ Thiệp Sẽ Hiện Ra Với Đường Dẫn Chung & Hai Đường Dẫn Riêng Cho Nhà Trai & Nhà Gái`,
      `Mỗi Thiệp Đã Đăng Có Hiệu Lực ${retentionMonths} Tháng Kể Từ Lần Đăng Đầu. Ngày Hết Hạn Luôn Hiện Ở Trang Sửa Thiệp & Danh Sách Thiệp Của Bạn; Sau Ngày Đó Thiệp Cùng Toàn Bộ Ảnh & Nhạc Sẽ Tự Động Bị Xóa. Gỡ Đăng Rồi Đăng Lại Không Kéo Dài Thời Hạn`,
      'Bạn Chỉ Việc Sao Chép Đường Dẫn & Gửi Qua Zalo, Messenger Hoặc Tin Nhắn. Dùng Đường Dẫn Riêng Cho Từng Bên Nếu Muốn Khách Của Mỗi Nhà Thấy Đúng Thông Tin Của Gia Đình Mình',
    ],
  },
  {
    title: 'Thiệp Sinh Nhật & Thiệp Gửi Riêng',
    body: [
      `Ngoài Thiệp Cưới, Bấm Biểu Tượng Lưới Cạnh Logo Để Chọn Thiệp ${joinWords(['Sinh Nhật', ...cardOccasions], 'Hoặc')}. Thiệp Sinh Nhật Gửi Cho Mọi Khách Mời, Cần Tên Người Được Mừng Sinh Nhật & Ít Nhất 1 Bữa Tiệc Có Ngày, Giờ & Địa Chỉ, Dùng ${costs.birthday} V Khi Đăng Lần Đầu`,
      `Thiệp ${joinWords(cardOccasions, '&')} Gửi Riêng Cho 1 Người, Cần Tên Người Gửi, Người Nhận & Lời Nhắn, Dùng ${costs.christmas} V Khi Đăng Lần Đầu. Thiệp Có Đường Dẫn Ngẫu Nhiên Khó Đoán; Bạn Có Thể Đặt Thêm Câu Hỏi Bí Mật Để Chỉ Người Biết Câu Trả Lời Mới Mở Được. Từ Lần Đăng Đầu, Tên Người Gửi & Người Nhận Được Khóa Lại`,
    ],
  },
  {
    title: 'Chỉnh Sửa, Gỡ Đăng & Xóa Thiệp',
    body: [
      'Bạn Có Thể Sửa Nội Dung Bất Cứ Lúc Nào, Thay Đổi Sẽ Được Cập Nhật Ngay Trên Đường Dẫn Đã Gửi. Nếu Cần Tạm Ngưng, Bấm Gỡ Đăng Để Ẩn Thiệp Khỏi Khách Mời Mà Vẫn Giữ Lại Toàn Bộ Nội Dung; Đăng Lại Sau Đó Không Tốn Thêm V',
      'Mục Xóa Thiệp Ở Cuối Trang Sẽ Xóa Hẳn Thiệp & Không Thể Khôi Phục, Vì Vậy Hãy Cân Nhắc Kỹ Trước Khi Xác Nhận',
    ],
  },
  {
    title: 'Câu Hỏi Thường Gặp',
    body: [
      'Nếu Báo Thiệp Vừa Được Sửa Ở Nơi Khác, Hãy Tải Lại Trang Rồi Chỉnh Sửa Lại Để Không Ghi Đè Lên Thay Đổi Mới Nhất',
      'Cần Thêm Trợ Giúp? Hãy Xem Trang Liên Hệ Để Gửi Câu Hỏi Cho Chúng Tôi',
    ],
  },
];
export default async function GuidePage() {
  const sections = sectionsOf((await loadPrices()).costs);
  return (
    <div className={styles.page}>
      <JsonLd data={articleGraph('/guide', guideTitle, guideDescription)} />
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Hướng Dẫn
        </p>
        <h1 className={styles.title}>
          Tạo Thiệp Cưới <em>Từng Bước</em> 1
        </h1>
        <p className={styles.lead}>{intro}</p>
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
      <div className={styles.CTA}>
        <h2 className={styles.CTATitle}>Bắt Đầu Ngay Hôm Nay</h2>
        <Link href={'/createInvitation'} className={`${UI.btn} ${UI.primary}`}>
          Tạo Thiệp
        </Link>
      </div>
    </div>
  );
}