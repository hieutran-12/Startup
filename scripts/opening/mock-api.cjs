// API giả CHỈ ĐỂ KIỂM THỬ (không phải backend): phục vụ GET /api/public/invitations/t-<Mẫu> trên :8000 để chạy được route khách thật /invitation/t-<Mẫu>.
// Chạy: node scripts/opening/mock-api.cjs   (dừng bằng Ctrl+C / kill tiến trình do mình khởi động)
const http = require('http');
const dto = (key) => ({
  product: 'wedding', slug: 't-' + key, templateKey: key, side: null,
  content: { couple: { groom: { fullName: 'Hoàng Nam', displayName: 'Hoàng Nam' }, bride: { fullName: 'Thảo Vy', displayName: 'Thảo Vy' } }, celebrant: {}, card: {}, style: { hue: null }, schedule: [], dressColors: [], texts: {}, showCountdown: false },
  events: [{ ID: 'e1', eventType: 'reception', hostSide: 'groom', eventName: 'Tiệc cưới', eventDate: '2027-03-14', startTime: '18:00:00', venueName: 'Nhà hàng Hoa Sen', address: 'Hà Nội', mapsURL: null, displayName: 'Tiệc cưới', lunarDate: null }],
  coverMediaID: null, groomPhotoMediaID: null, bridePhotoMediaID: null, musicMediaID: null, gallery: [], mediaByID: {}, publishedAt: '2026-12-01T00:00:00Z', watermark: false,
});
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const m = /^\/api\/public\/invitations\/t-([A-Za-z0-9]+)(\/seen)?$/.exec(u.pathname) || /^\/public\/invitations\/t-([A-Za-z0-9]+)(\/seen)?$/.exec(u.pathname);
  if (m && !m[2] && req.method === 'GET') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify(dto(m[1]))); }
  if (m && m[2]) { res.writeHead(204); return res.end(); }
  res.writeHead(401, { 'content-type': 'application/json' }); res.end(JSON.stringify({ message: 'mock: chưa đăng nhập' }));
}).listen(8000, '127.0.0.1', () => console.log('mock-api :8000'));
