import type { CSSProperties, ReactNode } from 'react';
const googleMaps = 'https://www.google.com/maps';
export function mapSource(address: string, mapsURL = '') {
  let query = address.trim();
  let url: URL | undefined;
  try {
    if (mapsURL.trim()) url = new URL(mapsURL.trim());
  } catch {
  }
  if (url?.protocol === 'https:' && ['www.google.com', 'maps.google.com', 'google.com'].includes(url.hostname)) {
    const embed = url.searchParams.get('pb');
    if (url.pathname === '/maps/embed' && embed) {
      return `${googleMaps}/embed?${new URLSearchParams({ pb: embed })}`;
    }
    if (url.pathname === '/maps' || url.pathname.startsWith('/maps/') || url.hostname === 'maps.google.com' && url.pathname === '/') {
      const place = /^\/maps\/place\/([^/]+)/.exec(url.pathname);
      const pin = place && /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/.exec(url.pathname);
      query = (pin && `${pin[1]},${pin[2]}`) || url.searchParams.get('destination') || url.searchParams.get('query') || url.searchParams.get('q') || query;
      if (!query && place) query = new URLSearchParams(`place=${place[1]}`).get('place') || '';
    }
  }
  return query ? `${googleMaps}?${new URLSearchParams({ q: query, output: 'embed', hl: 'vi' })}` : '';
}
export function LocationMap({ address, mapsURL, id, height = 260 }: { address: string; mapsURL?: string; id?: string; height?: CSSProperties['height'] }) {
  const src = mapSource(address, mapsURL);
  if (!src) return null;
  return (
    <iframe
      id={id}
      title={address ? `Bản Đồ Google Maps – ${address}` : 'Bản Đồ Google Maps'}
      src={src}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ display: 'block', width: '100%', height, border: 0, borderRadius: 12, background: '#efede8' }}
    />
  );
}
export function WeddingLocationMap({ address, mapsURL, label, labelStyle, id }: { address: string; mapsURL?: string; label?: ReactNode; labelStyle?: CSSProperties; id?: string }) {
  if (!mapSource(address, mapsURL)) return null;
  return (
    <section aria-label="Chỉ Đường" style={{ boxSizing: 'border-box', width: '100%', minWidth: 0, maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
      <h2 style={{ ...labelStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, margin: '0 0 12px', fontSize: 18, fontWeight: 600, lineHeight: 1.25 }}>
        {label ?? 'Chỉ Đường'}
      </h2>
      {id && address && <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: 1.5, overflowWrap: 'anywhere' }}>{address}</p>}
      <div style={{ border: '1px solid rgb(99 76 62 / 22%)', padding: 4, background: '#fffdf9', borderRadius: 17, boxShadow: '0 6px 20px rgb(63 42 30 / 10%)' }}>
        <LocationMap address={address} mapsURL={mapsURL} id={id} height="clamp(280px, 58vw, 360px)" />
      </div>
    </section>
  );
}