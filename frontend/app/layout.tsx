import { ColorSchemeScript } from '@mantine/core';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import './globals.css';
import { productScript } from '@/app/products';
import { siteURL } from '@/app/environment';
import { Providers } from '@/app/shared';
import { shareImage } from '@/app/seo';
export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  applicationName: 'Vows',
  title: { default: 'Thiệp Cưới Online Đẹp, Tạo Miễn Phí · Vows', template: '%s · Vows' },
  description: 'Tạo Thiệp Cưới Online, Thiệp Mời Sinh Nhật & Thiệp Chúc Mừng Noel, Tết, 8/3, 20/10, Valentine, 20/11. Gửi Qua Zalo, Messenger Bằng 1 Đường Link',
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }], apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }] },
  openGraph: { siteName: 'Vows', locale: 'vi_VN', type: 'website', images: [{ url: shareImage, alt: 'Vows · Thiệp Cưới Online' }] },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false, email: false, address: false },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
        <script dangerouslySetInnerHTML={{ __html: productScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}