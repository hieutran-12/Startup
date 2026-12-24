import { JsonLd, articleGraph, pageMeta } from '@/app/_lib/seo';
import UI from '@/app/_components/shared.module.css';
import styles from './page.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
const guideTitle = 'Cẩm Nang Cưới: Chuẩn Bị Đám Cưới Từ A Đến Z';
const guideDescription = 'Cẩm Nang Chuẩn Bị Đám Cưới: Lên Kế Hoạch, Ngân Sách, Khách Mời, Thiệp Mời & Những Điều Dễ Bị Bỏ Quên';
export const metadata: Metadata = pageMeta('/weddingGuide', guideTitle, guideDescription);
type Section = { title: string; body: string[]; points?: string[] };
const intro = '1 Đám Cưới Không Bắt Đầu Từ Chiếc Váy Hay Tấm Thiệp, Mà Từ Vài Câu Hỏi Giản Dị: Hai Bạn Muốn Ngày Hôm Ấy Có Cảm Giác Như Thế Nào & Ai Là Những Người Hai Bạn Muốn Ở Bên. Cẩm Nang Này Đi Qua Từng Chặng Chuẩn Bị Theo Thứ Tự Hợp Lý Nhất, Để Bạn Bớt Lo & Dành Nhiều Thời Gian Hơn Cho Điều Thật Sự Quan Trọng';
const sections: Section[] = [
  {
    title: 'Bắt Đầu Từ Ngân Sách & Danh Sách Khách Mời',
    body: [
      'Hai Việc Này Quyết Định Gần Như Mọi Lựa Chọn Phía Sau, Nên Hãy Làm Trước Tiên. Ngồi Cùng Nhau & Nếu Có Thể Là Cùng Cả Hai Gia Đình, Để Thống Nhất Con Số Mà Mọi Người Thấy Thoải Mái. Ngân Sách Tốt Không Phải Là Ngân Sách Lớn, Mà Là Ngân Sách Không Khiến Ai Phải Lo Lắng Sau Ngày Cưới',
      'Danh Sách Khách Mời Nên Được Viết Thành Ba Nhóm: Những Người Nhất Định Phải Có Mặt, Những Người Rất Muốn Mời & Những Người Có Thể Mời Nếu Còn Chỗ. Cách Chia Này Giúp Bạn Cắt Giảm Nhẹ Nhàng Khi Số Khách Vượt Dự Kiến, Thay Vì Phải Cân Nhắc Từng Cái Tên Trong Lúc Áp Lực',
    ],
    points: ['Dành 1 Khoản Dự Phòng Cho Những Phát Sinh Nhỏ', 'Hỏi Ý Kiến Hai Bên Gia Đình Về Số Bàn Mỗi Bên', 'Ghi Lại Mọi Khoản Chi Vào 1 Bảng Tính Chung'],
  },
  {
    title: 'Lập Mốc Thời Gian Từ Sớm',
    body: [
      'Những Dịch Vụ Được Ưa Chuộng Như Địa Điểm, Nhiếp Ảnh & Trang Điểm Thường Kín Lịch Sớm, Nhất Là Vào Các Ngày Đẹp Trong Năm. Vì Vậy, Thời Gian Chuẩn Bị Càng Dài Thì Bạn Càng Có Nhiều Lựa Chọn & Càng Ít Phải Vội',
      'Bạn Có Thể Chia Kế Hoạch Thành Các Mốc Lớn: Chốt Ngày & Địa Điểm Trước, Rồi Đến Nhiếp Ảnh, Trang Phục, Thực Đơn & Cuối Cùng Là Thiệp Mời Cùng Các Chi Tiết Trang Trí. Mỗi Mốc Nên Có 1 Người Chịu Trách Nhiệm Chính Để Việc Không Bị Bỏ Sót',
    ],
  },
  {
    title: 'Chọn Địa Điểm & Thực Đơn',
    body: [
      'Hãy Đến Xem Địa Điểm Vào Đúng Khung Giờ Bạn Định Tổ Chức. Ánh Sáng, Tiếng Ồn, Chỗ Đỗ Xe & Lối Đi Cho Người Lớn Tuổi Đều Là Những Điều Chỉ Nhìn Thấy Khi Có Mặt Tại Đó. Đừng Ngại Hỏi Kỹ Về Những Khoản Phí Phát Sinh Như Âm Thanh, Trang Trí Hay Giờ Kéo Dài',
      'Với Thực Đơn, Hãy Nghĩ Đến Người Ăn Trước Khi Nghĩ Đến Món. Khách Lớn Tuổi, Trẻ Nhỏ Hay Người Ăn Chay Đều Cần Được Chuẩn Bị Chu Đáo. 1 Thực Đơn Vừa Phải, Ngon & Lên Món Đúng Giờ Luôn Đáng Nhớ Hơn 1 Thực Đơn Cầu Kỳ Nhưng Chậm Trễ',
    ],
  },
  {
    title: 'Trang Phục, Ảnh Cưới & Những Người Đồng Hành',
    body: [
      'Chọn Những Người Hiểu Phong Cách Của Hai Bạn Thay Vì Chỉ Chọn Người Nổi Tiếng Nhất. Hãy Xem Kỹ Bộ Ảnh Cũ Của Nhiếp Ảnh Gia, Trò Chuyện Để Chắc Rằng Cách Làm Việc Của Họ Hợp Với Mình. 1 Buổi Chụp Thoải Mái Thường Cho Ra Những Bức Ảnh Tự Nhiên Nhất',
      'Trang Phục Cần Được Thử Nhiều Lần, Ít Nhất 1 Lần Gần Sát Ngày Cưới, Vì Cơ Thể Mỗi Người Đều Có Thể Thay Đổi Trong Thời Gian Chuẩn Bị. Đừng Quên Giày, Phụ Kiện & 1 Bộ Đồ Thoải Mái Để Thay Khi Cần',
    ],
  },
  {
    title: 'Thiệp Mời: Viết Gì & Gửi Khi Nào',
    body: [
      '1 Tấm Thiệp Tốt Trả Lời Ngay Những Câu Hỏi Khách Mời Hay Hỏi Nhất: Ai Mời, Khi Nào, Ở Đâu & Đi Đường Nào. Hãy Ghi Rõ Ngày Giờ, Tên Địa Điểm, Địa Chỉ & 1 Đường Dẫn Bản Đồ Để Khách Mở Thẳng Trên Điện Thoại. Nếu Có Nhiều Sự Kiện Như Lễ Gia Tiên & Tiệc Cưới, Hãy Tách Riêng Từng Sự Kiện Với Giờ Giấc Cụ Thể',
      'Về Thời Điểm Gửi, Hãy Gửi Đủ Sớm Để Khách Sắp Xếp Lịch, Nhưng Không Quá Sớm Để Khỏi Quên. Với Người Ở Xa Hoặc Cần Di Chuyển, Nên Báo Trước Nhiều Hơn. Thiệp Trực Tuyến Giúp Bạn Gửi Đồng Loạt Qua Tin Nhắn, Đồng Thời Sửa Thông Tin Nếu Có Thay Đổi Mà Không Phải In Lại',
    ],
    points: ['Gửi 1 Đường Dẫn Hoặc Mã QR Qua Zalo, Messenger', 'Có Link Riêng Cho Khách Nhà Trai & Nhà Gái', 'Sửa Thông Tin Bất Cứ Lúc Nào Mà Không Phải In Lại'],
  },
  {
    title: 'Nghi Thức Truyền Thống',
    body: [
      'Nhiều Gia Đình Giữ Các Nghi Lễ Như Ăn Hỏi & Lễ Gia Tiên Trước Ngày Tiệc. Mỗi Vùng Miền, Mỗi Gia Đình Có Cách Làm Khác Nhau, Vì Vậy Cách Tốt Nhất Là Hỏi Người Lớn Trong Nhà Về Những Điều Cần Chuẩn Bị, Từ Mâm Quả Đến Thứ Tự Buổi Lễ',
      'Hãy Ghi Lại Các Việc Cần Làm & Giao Cho Từng Người Cụ Thể. Khi Mọi Người Đều Biết Mình Phụ Trách Phần Nào, Ngày Lễ Sẽ Diễn Ra Nhẹ Nhàng & Trang Trọng Hơn Rất Nhiều',
    ],
  },
  {
    title: 'Chăm Sóc Khách Mời & Những Điều Dễ Bị Bỏ Sót',
    body: [
      'Khách Mời Nhớ Về Đám Cưới Qua Cảm Giác Được Chào Đón. Hãy Cử Người Đón Khách Ở Cửa, Chuẩn Bị Bảng Chỉ Dẫn Bàn & Dành Vài Phút Trò Chuyện Với Những Người Đã Đi Xa Để Dự. 1 Lời Cảm Ơn Chân Thành Vào Cuối Buổi Có Giá Trị Hơn Nhiều Món Quà Lưu Niệm',
      'Những Chi Tiết Nhỏ Thường Bị Quên Là Chỗ Đỗ Xe, Người Phụ Trách Phong Bì Mừng Cưới, Nước Uống Cho Dàn Nhạc & Ê-kíp & 1 Người Đứng Ra Xử Lý Sự Cố Để Cô Dâu Chú Rể Không Phải Bận Tâm',
    ],
  },
  {
    title: 'Ngày Cưới & Những Ngày Sau Đó',
    body: [
      'Vào Ngày Cưới, Hãy Tin Vào Những Gì Đã Chuẩn Bị. Sẽ Có Điều Gì Đó Không Đúng Kế Hoạch & Thường Thì Chính Những Khoảnh Khắc Ngoài Dự Tính Ấy Lại Trở Thành Kỷ Niệm Đẹp. Hãy Ăn Sáng Đầy Đủ, Uống Đủ Nước & Để 1 Người Đáng Tin Cậy Giữ Lịch Trình Thay Bạn',
      'Sau Đám Cưới, Đừng Quên Gửi Lời Cảm Ơn Đến Khách Mời & Những Người Đã Giúp Đỡ. 1 Lời Nhắn Ngắn Kèm Vài Tấm Ảnh Đẹp Là Đủ Để Khép Lại Hành Trình Chuẩn Bị Bằng 1 Cái Kết Ấm Áp',
    ],
  },
];
export default function WeddingGuidePage() {
  return (
    <div className={styles.page}>
      <JsonLd data={articleGraph('/weddingGuide', guideTitle, guideDescription)} />
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Cẩm Nang Cưới
        </p>
        <h1 className={styles.title}>
          Chuẩn Bị Đám Cưới <em>Nhẹ Nhàng</em> Hơn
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
        <h2 className={styles.CTATitle}>Sẵn Sàng Gửi Lời Mời Đầu Tiên?</h2>
        <Link href={'/createInvitation'} className={`${UI.btn} ${UI.primary}`}>
          Bắt Đầu Tạo Thiệp
        </Link>
      </div>
    </div>
  );
}