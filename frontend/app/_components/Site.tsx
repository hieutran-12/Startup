'use client';
import { type AuthMode, BrandLogo, ProductIcon, brandName, routes, useAuth, useHeaderProduct, usePrices } from '@/app/_components/shared';
import { IconApps, IconCards, IconWallet, IconLogout, IconShieldLock, IconUser } from '@tabler/icons-react';
import { type Product, createPath, products, templatesPath } from '@/app/_lib/products';
import { type MouseEvent as LinkEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { ease, fade, move, rise, unroll } from '@/app/_lib/motion';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { MotionRoot } from '@/app/_components/Motion';
import { RouteLine, isArriving } from './RouteLine';
import { usePathname, useRouter } from 'next/navigation';
import { creditText } from '@/app/account/packs';
import UI from './shared.module.css';
import { Menu } from '@mantine/core';
import Link from 'next/link';
type NavLink = { label: string; to: string };
type NavGroup = { title: string; links: NavLink[] };
const weddingNav: NavLink[] = [
  { label: 'Mẫu Thiệp', to: routes.templates },
  { label: 'Tính Năng', to: '/#features' },
  { label: 'Cách Tạo', to: '/#howItWorks' },
  { label: 'Bảng Giá', to: routes.pricing },
  { label: 'Cẩm Nang Cưới', to: routes.weddingGuide },
];
function navFor(product: Product | undefined): NavLink[] {
  if (!product || product.key === 'wedding') return weddingNav;
  return [
    { label: 'Mẫu Thiệp', to: templatesPath(product.key) },
    { label: 'Tính Năng', to: `${product.path}#features` },
    { label: 'Cách Tạo', to: `${product.path}#howItWorks` },
    { label: 'Bảng Giá', to: routes.pricing },
  ];
}
function footerFor(product: Product | undefined): NavGroup[] {
  const wedding = !product || product.key === 'wedding';
  const home = wedding ? '/' : product.path;
  return [
    { title: 'Thiệp Theo Dịp', links: products.map((item) => ({ label: item.name, to: item.path })) },
    {
      title: 'Sản Phẩm',
      links: [
        { label: 'Mẫu Thiệp', to: wedding ? routes.templates : templatesPath(product.key) },
        { label: 'Tính Năng', to: `${home}#features` },
        { label: 'Bảng Giá', to: routes.pricing },
      ],
    },
    {
      title: 'Hỗ Trợ',
      links: [
        ...(wedding ? [{ label: 'Cẩm Nang Cưới', to: routes.weddingGuide }, { label: 'Hướng Dẫn', to: routes.guide }] : []),
        { label: 'Liên Hệ', to: routes.contact },
        { label: 'Điều Khoản Sử Dụng', to: routes.terms },
        { label: 'Chính Sách Bảo Mật', to: routes.privacy },
      ],
    },
  ];
}
function useDropdownMotion(transformOrigin: string) {
  const reduced = useReducedMotion();
  return {
    duration: reduced ? 0 : 200,
    exitDuration: reduced ? 0 : 130,
    timingFunction: `cubic-bezier(${ease.out.join(',')})`,
    transition: { in: { opacity: 1, transform: 'none' }, out: { opacity: 0, transform: 'translateY(-8px) scale(0.96)' }, common: { transformOrigin }, transitionProperty: 'opacity, transform' },
  };
}
function UserMenu() {
  const transitionProps = useDropdownMotion('top right');
  const { user, logout } = useAuth();
  const router = useRouter();
  if (!user) return null;
  return (
    <Menu position="bottom-end" width={240} offset={12} transitionProps={transitionProps}>
      <Menu.Target>
        <button type="button" className={UI.userBtn} aria-label="Menu Tài Khoản">
          <IconUser size={20} stroke={1.6} aria-hidden="true" />
        </button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>{user.name}</Menu.Label>
        <Menu.Item leftSection={<IconCards size={16} />} onClick={() => router.push(routes.invitations)}>
          Thiệp Của Tôi
        </Menu.Item>
        <Menu.Item leftSection={<IconWallet size={16} />} rightSection={<span className={UI.balance}>{creditText(user.credits)}</span>} onClick={() => router.push(routes.wallet)}>
          Ví
        </Menu.Item>
        <Menu.Item leftSection={<IconUser size={16} />} onClick={() => router.push(routes.account)}>
          Tài Khoản
        </Menu.Item>
        {user.isAdmin && (
          <Menu.Item leftSection={<IconShieldLock size={16} />} onClick={() => router.push(routes.admin)}>
            Quản Trị
          </Menu.Item>
        )}
        <Menu.Divider />
        <Menu.Item leftSection={<IconLogout size={16} />} onClick={() => void logout()}>
          Đăng Xuất
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
function glideTo(event: LinkEvent<HTMLAnchorElement>, to: string) {
  const [path, hash] = to.split('#');
  const target = path === window.location.pathname ? document.getElementById(hash) : null;
  if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  window.history.pushState(null, '', to);
  target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function NavItem({ to, className, children, onClick, current }: { to: string; className: string; children: ReactNode; onClick?: () => void; current?: boolean }) {
  const aria = current ? 'page' : undefined;
  if (to.includes('#')) {
    return (
      <a
        className={className}
        href={to}
        onClick={(event) => {
          onClick?.();
          glideTo(event, to);
        }}
      >
        {children}
      </a>
    );
  }
  return <Link className={className} href={to} onClick={onClick} aria-current={aria}>{children}</Link>;
}
function Arrow() {
  return (
    <svg className={UI.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function ProductSwitcher({ current }: { current: Product | undefined }) {
  const transitionProps = useDropdownMotion('top left');
  const { costs } = usePrices().value;
  return (
    <Menu position="bottom-start" width={300} offset={12} transitionProps={transitionProps} classNames={{ item: UI.switcherItem }}>
      <Menu.Target>
        <button type="button" className={UI.switcher} aria-label="Chọn Loại Thiệp">
          <IconApps size={20} stroke={1.6} aria-hidden="true" />
          <span>{current?.short ?? 'Các Loại Thiệp'}</span>
        </button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>Thiệp Cho Mọi Dịp</Menu.Label>
        {products.map((product) => (
          <Menu.Item key={product.key} component={Link} href={product.path} aria-current={current?.key === product.key ? 'page' : undefined} leftSection={<ProductIcon product={product.key} />}>
            <span className={UI.switcherName}>{product.name}</span>
            <span className={UI.switcherNote}>
              {product.forWhom} · {creditText(costs[product.key])}
            </span>
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
type Spot = { x: number; width: number };
type Pill = { from: Spot | null; at: Spot; lit: string | null };
const spotOf = (link: HTMLElement): Spot => ({ x: link.offsetLeft, width: link.offsetWidth });
function DesktopNav({ links, isCurrent }: { links: NavLink[]; isCurrent: (to: string) => boolean }) {
  const barRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<Pill | null>(null);
  const activeLink = () => barRef.current?.querySelector<HTMLElement>('[aria-current="page"]') ?? null;
  useEffect(() => {
    const reset = () => setPill(null);
    window.addEventListener('resize', reset);
    return () => window.removeEventListener('resize', reset);
  }, []);
  const onOver = (e: PointerEvent<HTMLDivElement>) => {
    const link = e.pointerType === 'mouse' ? (e.target as HTMLElement).closest('a') : null;
    if (!link) return;
    const active = activeLink();
    const lit = link.getAttribute('href');
    setPill((last) => (last?.lit === lit ? last : { from: last ? last.from : active && spotOf(active), at: spotOf(link), lit }));
  };
  const onLeave = () => {
    const active = activeLink();
    setPill((last) => last && { ...last, at: active ? spotOf(active) : last.at, lit: active?.getAttribute('href') ?? null });
  };
  return (
    <div ref={barRef} className={`${UI.links} ${pill ? UI.gliding : ''}`} onPointerOver={onOver} onPointerLeave={onLeave}>
      {pill && <m.span className={UI.navPill} aria-hidden="true" initial={pill.from ? { ...pill.from, opacity: 1 } : { ...pill.at, opacity: 0 }} animate={{ ...pill.at, opacity: pill.lit ? 1 : 0 }} transition={{ default: move.glide, opacity: move.quick }} />}
      {links.map((item) => (
        <NavItem key={item.label} to={item.to} className={`${UI.navLink} ${isCurrent(item.to) ? UI.active : ''} ${pill?.lit === item.to ? UI.lit : ''}`} current={isCurrent(item.to)}>
          {item.label}
        </NavItem>
      ))}
    </div>
  );
}
export function SiteHeader({ variant = 'overlay' }: { variant?: 'overlay' | 'page' }) {
  const { user, logout, openAuth } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !toggleRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.dataset.menuOpen = 'true';
    return () => {
      delete root.dataset.menuOpen;
    };
  }, [open]);
  const close = () => setOpen(false);
  const openAuthFromMenu = (mode: AuthMode) => {
    close();
    openAuth(mode);
  };
  const onLogout = () => {
    close();
    void logout();
  };
  const product = useHeaderProduct(pathname);
  const nav = navFor(product);
  useEffect(() => {
    document.documentElement.dataset.product = product?.key ?? 'wedding';
  }, [product]);
  const isCurrent = (to: string) => {
    const path = to.split('?')[0];
    return !to.includes('#') && (pathname === path || pathname.startsWith(`${path}/`));
  };
  const createHref = createPath(product?.key ?? 'wedding');
  return (
    <MotionRoot>
      <header className={`${UI.header} ${variant === 'overlay' ? UI.overlay : UI.page}`}>
        <div className={`${UI.wrap} ${UI.hdrInner}`}>
          <nav className={UI.nav} aria-label="Điều Hướng Chính">
            <div className={UI.brandRow}>
              <Link href={routes.home} className={UI.hdrBrand} aria-label="Về Trang Chủ">
                <BrandLogo />
              </Link>
              <ProductSwitcher current={product} />
            </div>
            <DesktopNav key={`${pathname}|${product?.key}|${user?.ID}`} links={user ? [...nav, { label: 'Thiệp Của Tôi', to: routes.invitations }] : nav} isCurrent={isCurrent} />
            <div className={UI.actions}>
              {user ? (
                <UserMenu />
              ) : (
                <>
                  <button type="button" className={UI.login} onClick={() => openAuth('login')}>
                    Đăng Nhập
                  </button>
                  <button type="button" className={`${UI.userBtn} ${UI.loginIcon}`} aria-label="Đăng Nhập" onClick={() => openAuth('login')}>
                    <IconUser size={20} stroke={1.6} aria-hidden="true" />
                  </button>
                </>
              )}
              <NavItem to={createHref} className={`${UI.btn} ${UI.primary} ${UI.sm} ${UI.CTA}`}>
                Tạo Thiệp
                <Arrow />
              </NavItem>
              <button
                ref={toggleRef}
                type="button"
                className={UI.menuBtn}
                aria-label={open ? 'Đóng Menu' : 'Mở Menu'}
                aria-expanded={open}
                aria-controls="mobileMenu"
                onClick={() => setOpen((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <m.path d="M4 8L20 8" initial={false} animate={{ d: open ? 'M6 6L18 18' : 'M4 8L20 8' }} transition={reduced ? { duration: 0 } : move.base} />
                  <m.path d="M4 16L20 16" initial={false} animate={{ d: open ? 'M6 18L18 6' : 'M4 16L20 16' }} transition={reduced ? { duration: 0 } : move.base} />
                </svg>
              </button>
            </div>
          </nav>
          <AnimatePresence>
            {open && (
              <m.div ref={menuRef} id="mobileMenu" className={UI.mobileMenu} variants={reduced ? fade : unroll} initial="hidden" animate="shown" exit="hidden">
                <m.div className={UI.mobileAccount} variants={rise}>
                  {user ? (
                    <>
                      <NavItem to={routes.invitations} className={`${UI.btn} ${UI.primary} ${UI.mobileAccountBtn}`} onClick={close} current={isCurrent(routes.invitations)}>
                        <IconCards size={20} stroke={1.6} aria-hidden="true" />
                        Thiệp Của Tôi
                      </NavItem>
                      <NavItem to={routes.account} className={`${UI.btn} ${UI.mobileAccountBtn} ${UI.mobileGhost}`} onClick={close} current={isCurrent(routes.account)}>
                        <IconUser size={20} stroke={1.6} aria-hidden="true" />
                        Tài Khoản
                      </NavItem>
                      <NavItem to={routes.wallet} className={UI.mobileCredits} onClick={close}>
                        <IconWallet size={18} stroke={1.6} aria-hidden="true" />
                        Ví
                        <span>{creditText(user.credits)}</span>
                      </NavItem>
                    </>
                  ) : (
                    <>
                      <button type="button" className={`${UI.btn} ${UI.primary} ${UI.mobileAccountBtn}`} onClick={() => openAuthFromMenu('login')}>
                        <IconUser size={20} stroke={1.6} aria-hidden="true" />
                        Đăng Nhập
                      </button>
                      <button type="button" className={`${UI.btn} ${UI.mobileAccountBtn} ${UI.mobileGhost}`} onClick={() => openAuthFromMenu('register')}>
                        Tạo Tài Khoản
                      </button>
                    </>
                  )}
                </m.div>
                {nav.map((item, i) => (
                  <m.div key={item.label} variants={rise}>
                    <NavItem to={item.to} className={UI.mobileLink} onClick={close} current={isCurrent(item.to)}>
                      <span className={UI.num}>{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </NavItem>
                  </m.div>
                ))}
                <div className={UI.mobileDivider} />
                <m.p className={UI.mobileHead} variants={rise}>Thiệp Cho Mọi Dịp</m.p>
                <m.div className={UI.mobileProducts} variants={rise}>
                  {products.map((item) => (
                    <Link key={item.key} href={item.path} className={UI.mobileProduct} onClick={close} aria-current={product?.key === item.key ? 'page' : undefined}>
                      <ProductIcon product={item.key} />
                      {item.short}
                    </Link>
                  ))}
                </m.div>
                {user && (
                  <m.div variants={rise}>
                    <div className={UI.mobileDivider} />
                    {user.isAdmin && (
                      <NavItem to={routes.admin} className={UI.mobileLink} onClick={close}>
                        Quản Trị
                      </NavItem>
                    )}
                    <button type="button" className={`${UI.mobileLink} ${UI.mobileBtn}`} onClick={onLogout}>
                      Đăng Xuất
                    </button>
                  </m.div>
                )}
              </m.div>
            )}
          </AnimatePresence>
        </div>
        <RouteLine />
      </header>
    </MotionRoot>
  );
}
export function SiteFooter() {
  const product = useHeaderProduct(usePathname());
  return (
    <footer className={UI.footer}>
      <div className={`${UI.wrap} ${UI.ftrInner}`}>
        <div className={UI.row}>
          <div className={UI.brandCol}>
            <Link href={routes.home} className={UI.brandLink} aria-label="Về Trang Chủ">
              <BrandLogo tone="rose" />
            </Link>
            <p className={UI.tagline}>Thiệp Online Cho Ngày Cưới, Sinh Nhật & Những Dịp Muốn Nói Lời Yêu Thương</p>
          </div>
          <div className={UI.navs}>
            {footerFor(product).map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className={UI.head}>{group.title}</p>
                {group.links.map((link) =>
                  link.to.includes('#') ? (
                    <a key={link.label} href={link.to} onClick={(event) => glideTo(event, link.to)}>{link.label}</a>
                  ) : (
                    <Link key={link.label} href={link.to}>{link.label}</Link>
                  ),
                )}
              </nav>
            ))}
          </div>
        </div>
        <p className={UI.copy}>© 2026 {brandName}</p>
      </div>
    </footer>
  );
}
export function PublicLayout({ children }: { children: ReactNode }) {
  const [arriving] = useState(isArriving);
  return (
    <>
      <SiteHeader variant="page" />
      <main className={arriving ? UI.arrive : undefined}>{children}</main>
      <SiteFooter />
    </>
  );
}