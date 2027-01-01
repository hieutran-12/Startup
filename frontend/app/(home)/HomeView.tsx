'use client';
import { type ReactElement, type ReactNode, type SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react';
import { cascade, lift, numeral, onceInView, rule, settle, sketch, words } from '@/app/_lib/motion';
import { LitText, MotionRoot, RevealFallback, Words } from '@/app/_components/Motion';
import { SiteFooter, SiteHeader } from '@/app/_components/Site';
import { creditText } from '@/app/account/packs';
import { routes } from '@/app/_components/shared';
import UI from '@/app/_components/shared.module.css';
import styles from './page.module.css';
import { m } from 'motion/react';
import { TemplateDeck } from './TemplateDeck';
import { HowToVideo } from './HowToVideo';
import { Phones } from './Phones';
import Link from 'next/link';
const heroContent = {
  eyebrow: 'Thiệp Cưới Online',
  titleBefore: 'Bước Qua Cánh Cổng,',
  titleAfterBreak: 'Bắt Đầu',
  titleEm: 'Mãi Mãi',
  titleEnd: '.',
  lead: 'Tạo Thiệp Cưới Online Trong Vài Phút. Chọn Mẫu, Thêm Ảnh Của Hai Bạn Rồi Gửi Khách 1 Đường Link',
  primaryCTA: 'Bắt Đầu Tạo Thiệp',
} as const;
const statementContent = {
  quote: 'Mỗi Chuyện Tình Có 1 Cánh Cổng Riêng. Tấm Thiệp Là Nơi Khách Mời Bước Qua Để Đến Với Hai Bạn',
  body: 'Lời Mời, Lịch Trình, Chỉ Đường, Album & Nhạc Nền Trong 1 Đường Link, Không Cần Tải Ứng Dụng',
} as const;
type HomeTemplate = { key: string; name: string; note: string };
type HomeProps = { templates: HomeTemplate[]; count: number; cost: number };
const stepsContent = {
  title: 'Ba Bước Để Gửi Lời Mời',
  items: [
    { title: 'Chọn Mẫu Thiệp', body: 'Mẫu Tối Giản, Cổ Điển Hay Hoa Lá. Đổi Mẫu Bất Cứ Lúc Nào, Nội Dung Vẫn Giữ Nguyên' },
    { title: 'Kể Câu Chuyện Của Hai Bạn', body: 'Thêm Ảnh Cưới, Lời Mời, Giờ Làm Lễ & Đãi Tiệc, Xem Thử Ngay Khi Gõ' },
    { title: 'Gửi 1 Đường Link', body: 'Gửi Link Hoặc Mã QR Qua Zalo, Messenger. Có Thể Ghi Tên Từng Khách Lên Thiệp' },
  ],
} as const;
type FeatureIcon = 'check' | 'pin' | 'QR' | 'photo' | 'music' | 'book';
const featuresContent = {
  title: 'Trên Tấm Thiệp Của Bạn',
  intro: 'Những Điều Khách Mời Hay Hỏi Nhất, Trả Lời Sẵn Ngay Trên Thiệp',
  items: [
    { icon: 'check', title: 'Lịch Trình Ngày Cưới', body: 'Giờ Đón Khách, Khai Tiệc & Từng Nghi Lễ, Kèm Đếm Ngược Đến Ngày Vui' },
    { icon: 'pin', title: 'Chỉ Đường', body: 'Khách Xem Địa Điểm Trên Google Maps Ngay Trong Thiệp' },
    { icon: 'QR', title: 'Chia Sẻ Bằng Mã QR', body: 'Mỗi Thiệp Có Mã QR Để In Hoặc Gửi, Khách Quét Là Mở Được Thiệp' },
    { icon: 'photo', title: 'Album Ảnh Cưới', body: 'Bộ Ảnh Của Hai Bạn, Vuốt Xem Mượt Trên Điện Thoại' },
    { icon: 'music', title: 'Nhạc Nền', body: 'Bài Hát Của Hai Bạn Vang Lên Khi Khách Chạm Vào Thiệp' },
    { icon: 'book', title: 'Lời Mời Theo Ý Bạn', body: 'Mọi Dòng Chữ Trên Thiệp Đều Sửa Được, Kể Cả Trang Phục Gợi Ý Cho Khách' },
  ] as { icon: FeatureIcon; title: string; body: string }[],
} as const;
const CTAContent = {
  titleBefore: 'Ngày Của Hai Bạn Bắt Đầu Từ',
  titleEm: '1 Lời Mời',
  titleEnd: '.',
  body: 'Tạo & Xem Thử Miễn Phí, Chỉnh Dần Đến Ngày Gửi. Chỉ Trả Khi Bạn Đăng Thiệp',
  CTA: 'Bắt Đầu Tạo Thiệp',
} as const;
const homeMedia = {
  videoDesktop: '/media/heroRose1080p.mp4',
  videoMobile: '/media/heroRose720p.mp4',
  poster: '/media/heroRoseStart.jpg',
  imageEnd: '/media/heroRoseEnd.jpg',
  imageStart: '/media/heroRoseStart.jpg',
} as const;
const heroRevealAt = 8;
type HeroStage = 'intro' | 'in';
function useHeroIntro() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const revealedRef = useRef(false);
  const fallbackRef = useRef<number | null>(null);
  const [stage, setStage] = useState<HeroStage>('intro');
  const [progress, setProgress] = useState(0);
  const [videoOff, setVideoOff] = useState(false);
  const [src, setSrc] = useState('');
  const clearFallback = useCallback(() => {
    if (fallbackRef.current !== null) {
      window.clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
  }, []);
  const reveal = useCallback(
    (hideVideo: boolean) => {
      clearFallback();
      if (!revealedRef.current) {
        revealedRef.current = true;
        setStage('in');
        setProgress(1);
      }
      if (hideVideo) setVideoOff(true);
    },
    [clearFallback],
  );
  const play = useCallback(() => {
    clearFallback();
    fallbackRef.current = window.setTimeout(() => reveal(false), 12000);
    const video = videoRef.current;
    if (!video) return;
    try {
      const p = video.play();
      if (p) p.catch(() => reveal(true));
    } catch {
      reveal(true);
    }
  }, [clearFallback, reveal]);
  useEffect(() => {
    setSrc(window.matchMedia('(max-width: 760px)').matches ? homeMedia.videoMobile : homeMedia.videoDesktop);
  }, []);
  useEffect(() => {
    if (!src) return;
    play();
    return clearFallback;
  }, [src, play, reveal, clearFallback]);
  const onTimeUpdate = (e: SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 8;
    if (!revealedRef.current) setProgress(video.currentTime / duration);
    if (video.currentTime >= Math.min(heroRevealAt, duration - 0.05)) reveal(false);
  };
  const onEnded = () => reveal(false);
  const onError = () => reveal(true);
  const skip = () => {
    videoRef.current?.pause();
    reveal(true);
  };
  const replay = () => {
    const video = videoRef.current;
    revealedRef.current = false;
    setStage('intro');
    setVideoOff(false);
    setProgress(0);
    if (video) video.currentTime = 0;
    play();
  };
  return { videoRef, src, stage, progress, videoOff, onTimeUpdate, onEnded, onError, skip, replay };
}
function HeroSection() {
  const hero = useHeroIntro();
  return (
    <section id="top" className={`${styles.hero} ${styles.gate}`} data-stage={hero.stage} aria-label="Giới Thiệu">
      <div className={`${styles.media} ${styles.heroMedia}`} aria-hidden="true">
        <div className={`${styles.bg} ${hero.videoOff ? styles.bgOn : ''}`} />
        <video
          ref={hero.videoRef}
          className={`${styles.video} ${hero.videoOff ? styles.videoOff : ''}`}
          src={hero.src || undefined}
          poster={homeMedia.poster}
          muted
          playsInline
          preload="none"
          onTimeUpdate={hero.onTimeUpdate}
          onEnded={hero.onEnded}
          onError={hero.onError}
        />
      </div>
      <div className={styles.haze} aria-hidden="true" />
      <SiteHeader variant="overlay" />
      <div className={`${styles.copy} ${styles.heroCopy}`}>
        <div className={`${UI.wrap} ${styles.row}`}>
          <div className={styles.text}>
            <h1 className={`${styles.eyebrow} ${styles.ln} ${styles.l1}`}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              {heroContent.eyebrow}
            </h1>
            <p className={`${styles.title} ${styles.ln} ${styles.l2}`}>
              <span className={styles.titleLine}>{heroContent.titleBefore}</span>
              <br />
              {heroContent.titleAfterBreak} <em>{heroContent.titleEm}</em>
              {heroContent.titleEnd}
            </p>
            <p className={`${styles.lead} ${styles.ln} ${styles.l3}`}>{heroContent.lead}</p>
            <div className={`${styles.CTA} ${styles.ln} ${styles.l4}`}>
              <Link className={`${UI.btn} ${UI.primary}`} href={routes.create}>
                {heroContent.primaryCTA}
                <ArrowIcon />
              </Link>
            </div>
          </div>
          <Phones shown={hero.stage === 'in'} />
        </div>
      </div>
      <div className={`${styles.skip} ${styles.introUI}`}>
        <button className={`${UI.btn} ${UI.primary} ${UI.sm}`} type="button" onClick={hero.skip}>
          Bỏ Qua
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 6l6 6-6 6M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className={`${styles.progress} ${styles.introUI}`} aria-hidden="true">
        <span
          className={styles.progressBar}
          style={{ width: `${Math.max(0, Math.min(100, hero.progress * 100))}%` }}
        />
      </div>
      <div className={`${styles.replay} ${styles.ln} ${styles.l5}`}>
        <button className={UI.textBtn} type="button" onClick={hero.replay}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
          Xem Lại Đoạn Mở Cổng
        </button>
      </div>
    </section>
  );
}
const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;
const icons: Record<FeatureIcon, ReactElement> = {
  check: (<svg {...iconProps}><m.circle cx="12" cy="12" r="9" variants={sketch} /><m.path d="M8 12.5l2.5 2.5L16 9.5" variants={sketch} /></svg>),
  pin: (<svg {...iconProps}><m.path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" variants={sketch} /><m.circle cx="12" cy="9.5" r="2.5" variants={sketch} /></svg>),
  QR: (<svg {...iconProps}><m.rect x="4" y="4" width="6" height="6" rx="1" variants={sketch} /><m.rect x="14" y="4" width="6" height="6" rx="1" variants={sketch} /><m.rect x="4" y="14" width="6" height="6" rx="1" variants={sketch} /><m.path d="M14 14h2v2M20 14v6h-6v-2M17 17h1" variants={sketch} /></svg>),
  photo: (<svg {...iconProps}><m.rect x="3" y="5" width="18" height="14" rx="2" variants={sketch} /><m.circle cx="9" cy="10" r="1.8" variants={sketch} /><m.path d="M21 16l-5-5-8 8" variants={sketch} /></svg>),
  music: (<svg {...iconProps}><m.path d="M9 18V5l11-2v13" variants={sketch} /><m.circle cx="6" cy="18" r="3" variants={sketch} /><m.circle cx="17" cy="16" r="3" variants={sketch} /></svg>),
  book: (<svg {...iconProps}><m.path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" variants={sketch} /><m.path d="M4 21V5M9 8h6M9 12h4" variants={sketch} /></svg>),
};
const ArrowIcon = () => (
  <svg className={UI.arrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <m.div className={className} data-reveal variants={cascade} initial="hidden" whileInView="shown" viewport={onceInView}>
      {children}
    </m.div>
  );
}
function StatementSection() {
  return (
    <section className={styles.statement} id="statement">
      <div className={`${UI.wrap} ${styles.statementRow}`}>
        <LitText className={styles.quote} text={statementContent.quote} />
        <m.p className={styles.body} data-reveal variants={lift} initial="hidden" whileInView="shown" viewport={onceInView}>{statementContent.body}</m.p>
      </div>
    </section>
  );
}
function SectionTitle({ text }: { text: string }) {
  return (
    <m.h2 className={styles.sectionTitle} data-reveal variants={words} initial="hidden" whileInView="shown" viewport={onceInView}>
      <Words text={text} />
    </m.h2>
  );
}
function TemplatesSection({ templates, count, cost }: HomeProps) {
  return (
    <section className={styles.templates} id="templates">
      <div className={UI.wrap}>
        <div className={styles.templatesHead}>
          <SectionTitle text="Xem Thử Vài Tấm Thiệp" />
          <m.p className={styles.templatesLead} data-reveal variants={lift} initial="hidden" whileInView="shown" viewport={onceInView}>
            Hơn {count} Mẫu Thiệp Cưới, Chạm Vào Để Xem Như Khách Mời Sẽ Thấy. {creditText(cost)} Mỗi Thiệp, Chỉ Trả Khi Đăng
          </m.p>
        </div>
      </div>
      <TemplateDeck templates={templates} />
      <div className={UI.wrap}>
        <div className={styles.templatesMore}>
          <Link className={`${UI.btn} ${UI.primary}`} href={routes.templates}>
            Xem Tất Cả Mẫu
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
function StepsSection() {
  return (
    <section className={styles.steps}>
      <div className={`${UI.wrap} ${styles.stepsRow}`}>
        <div className={styles.stepsMedia}>
          <HowToVideo />
        </div>
        <div className={styles.stepsContent} id="howItWorks">
          <SectionTitle text={stepsContent.title} />
          <ol className={styles.stepList}>
            {stepsContent.items.map((item, i) => (
              <m.li key={item.title} className={styles.step} data-reveal variants={cascade} initial="hidden" whileInView="shown" viewport={onceInView}>
                <m.span className={styles.stepRule} aria-hidden="true" variants={rule} />
                <m.span className={styles.stepNum} aria-hidden="true" variants={numeral}>{i + 1}</m.span>
                <m.div variants={lift}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </m.div>
              </m.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
function FeaturesSection() {
  return (
    <section className={styles.features}>
      <div className={`${UI.wrap} ${styles.featuresRow}`}>
        <div className={styles.featuresContent} id="features">
          <SectionTitle text={featuresContent.title} />
          <m.p className={styles.featuresIntro} data-reveal variants={lift} initial="hidden" whileInView="shown" viewport={onceInView}>{featuresContent.intro}</m.p>
          <ul className={styles.featureList}>
            {featuresContent.items.map((item) => (
              <m.li key={item.title} className={styles.feature} data-reveal variants={cascade} initial="hidden" whileInView="shown" viewport={onceInView}>
                <m.span className={styles.stepRule} aria-hidden="true" variants={rule} />
                {icons[item.icon]}
                <m.div variants={lift}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </m.div>
              </m.li>
            ))}
          </ul>
        </div>
        <Reveal className={styles.featuresMedia}>
          <m.div className={styles.archLayer} variants={settle}>
            <img
              className={`${styles.arch} ${styles.archRoses} ${styles.sdUp}`}
              src={homeMedia.imageEnd}
              alt="Trụ Hoa Hồng Leo Bên Cổng"
              loading="lazy"
              width={334}
              height={480}
            />
          </m.div>
          <m.div className={styles.archLayer} variants={settle}>
            <img
              className={`${styles.arch} ${styles.archLight} ${styles.sdDown}`}
              src={homeMedia.imageStart}
              alt="Giàn Hoa Rủ Trong Khoảng Sáng Sau Cổng"
              loading="lazy"
              width={229}
              height={310}
            />
          </m.div>
        </Reveal>
      </div>
    </section>
  );
}
function CTASection() {
  return (
    <section className={styles.secsCTA} id="start">
      <img className={`${styles.secsCTAImg} ${styles.CTAImg}`} src={homeMedia.imageStart} alt="" aria-hidden="true" loading="lazy" />
      <Reveal className={styles.CTABody}>
        <m.h2 className={styles.CTATitle} variants={words}>
          <Words text={CTAContent.titleBefore} />{' '}
          <span className={styles.keep}>
            <em><Words text={CTAContent.titleEm} /></em>
            <Words text={CTAContent.titleEnd} />
          </span>
        </m.h2>
        <m.p variants={lift}>{CTAContent.body}</m.p>
        <m.div variants={lift}>
          <Link className={`${UI.btn} ${UI.primary}`} href={routes.create}>
            {CTAContent.CTA}
            <ArrowIcon />
          </Link>
        </m.div>
      </Reveal>
    </section>
  );
}
export function HomeView(props: HomeProps) {
  return (
    <MotionRoot>
      <div className={styles.page}>
        <RevealFallback />
        <HeroSection />
        <div className={styles.blendZone}>
          <StatementSection />
          <TemplatesSection {...props} />
          <StepsSection />
          <FeaturesSection />
        </div>
        <CTASection />
        <SiteFooter />
      </div>
    </MotionRoot>
  );
}