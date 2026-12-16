import { contactPhone, pageMeta, phoneText } from '@/app/seo';
import UI from '@/app/shared.module.css';
import styles from './page.module.css';
import type { Metadata } from 'next';
export const metadata: Metadata = pageMeta('/contact', 'Liên Hệ', 'Liên Hệ Đội Ngũ Vows Để Được Hỗ Trợ Về Thiệp, Gói Dịch Vụ Hoặc Góp Ý');
const topics = ['Thiết Kế Mẫu Thiệp Riêng', 'Hỗ Trợ Tạo Thiệp', 'Bảng Giá & Thanh Toán', 'Hợp Tác', 'Góp Ý', 'Khác'];
const contactEmail = 'admin@ketduyen.me';
const channels = [
  { label: 'Điện Thoại & Zalo', value: phoneText, note: 'Đặt Thiết Kế Mẫu Thiệp Riêng Theo Yêu Cầu', href: `tel:${contactPhone}` },
  { label: 'Email', value: contactEmail, note: 'Phản Hồi Trong Giờ Làm Việc', href: `mailto:${contactEmail}` },
  { label: 'Giờ Làm Việc', value: '08:00 – 17:30, Thứ Hai Đến Thứ Sáu', note: 'Giờ Việt Nam' },
];
export default function ContactPage() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Liên Hệ
        </p>
        <h1 className={styles.title}>
          Chúng Tôi Luôn <em>Lắng Nghe</em> Bạn
        </h1>
        <p className={styles.lead}>Có Câu Hỏi Về Thiệp, Gói Dịch Vụ Hay Ý Tưởng Muốn Góp Ý? Hãy Để Lại Lời Nhắn, Chúng Tôi Sẽ Trả Lời Sớm Nhất Có Thể</p>
      </header>
      <div className={styles.layout}>
        <ul className={styles.channels}>
          {channels.map((c) => (
            <li key={c.label} className={styles.channel}>
              <p className={styles.channelLabel}>{c.label}</p>
              <p className={styles.channelValue}>{c.href ? <a href={c.href}>{c.value}</a> : c.value}</p>
              <p className={styles.channelNote}>{c.note}</p>
            </li>
          ))}
        </ul>
        <form className={styles.form} action={`mailto:${contactEmail}`} method="get">
          <label className={styles.field}>
            <span>Chủ Đề</span>
            <select name="subject" defaultValue={topics[0]}>
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className={styles.field}>
            <span>Nội Dung</span>
            <textarea name="body" rows={7} required />
          </label>
          <div className={styles.actions}>
            <button type="submit" className={`${UI.btn} ${UI.primary}`}>
              Gửi Lời Nhắn
            </button>
            <p className={styles.note}>Thư Sẽ Mở Trong Ứng Dụng Email Của Bạn</p>
          </div>
        </form>
      </div>
    </div>
  );
}