import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Vows · Thiệp Cưới Online',
    short_name: 'Vows',
    description: 'Tạo Thiệp Cưới Online, Thiệp Mời Sinh Nhật & Thiệp Chúc Mừng, Gửi Bằng 1 Đường Link',
    start_url: '/',
    display: 'standalone',
    lang: 'vi',
    background_color: '#f6e8ea',
    theme_color: '#9c3459',
    icons: [
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}