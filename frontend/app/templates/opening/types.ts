// Schema cấu hình màn bìa mở thiệp (Opening Engine). Mỗi mẫu có một file trong ./configs (sinh bằng scripts/opening/gen-pilots.mjs).
// Thời lượng, easing, số hạt, chu trình thời gian là hằng số dùng chung (xem ./timing.ts), không nằm ở cấu hình.
export type ParticleType = 'heart' | 'petal' | 'leaf' | 'happiness' | 'sparkle' | 'confetti' | 'flower';
export type Sway = {
  origin?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
  tipAt?: 'top' | 'bottom' | 'left' | 'right';
  noiseScale?: number;
};
export type CoverImage = {
  src: string;
  /** Lớp Tailwind đã có tiền tố `cdo:` (xem scripts/opening/build-css.mjs). Mọi vị trí/kích thước/độ mờ của ảnh nằm ở đây. */
  className: string;
  innerClassName?: string;
  /** Vẽ trên thẻ (không bị cắt bởi nền thẻ). */
  above?: boolean;
  /** Bay về phía người xem khi mở (flyOnOpen). */
  fly?: boolean;
  /** Rung kiểu roi (Whip). */
  sway?: Sway;
  /** Trôi lên xuống (envelope-float: translateY 0 -> -12px -> 0), chu kỳ tính bằng giây. Dùng cho HoaKhoV2Blue. */
  float?: number;
  floatDelay?: number;
};
export type OpeningConfig = {
  v: 1;
  /** id ChungDoi, để truy vết. */
  id: string;
  theme: {
    background: string;
    /** Màu đặt dưới nền khi nền bìa trong suốt một phần (xem gen-openings.mjs withBase); không có = nền đã đặc. */
    baseColor?: string;
    glass?: { blur: string; tint?: string };
    cardBg: string;
    cardBlend?: string;
    cardBackdrop?: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    dividerColor?: string;
    buttonBg: string;
    buttonText: string;
    contentMaxWidth?: string;
    inviteMessageClass?: string;
    nameFill?: { fill: string; stroke?: string; strokeWidth?: string };
    /** Tự co tên 30–36px (7 mẫu), xem ./fit.ts. */
    nameAutoFit?: boolean;
  };
  fonts: { couple: string; accent: string; ampersand: string };
  particles: { type: ParticleType; colors: string[] };
  seal: { kind: 'heart' } | { kind: 'mask' } | { kind: 'image'; src: string; className?: string };
  images: CoverImage[];
  /** Dữ liệu dùng khi trang demo không có dữ liệu thiệp (data = null). */
  autoScroll?: boolean; // mặc định bật (như ChungDoi); đặt false để tắt tự cuộn riêng cho mẫu
  sample: { groom: string; bride: string; date?: string };
};
export type OpeningModule = { default: OpeningConfig };
