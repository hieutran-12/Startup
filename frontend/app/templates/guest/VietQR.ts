export type GiftSide = 'groom' | 'bride';
export type GiftAccount = { BIN: string; number: string; holder: string };
export const banks: { BIN: string; name: string }[] = [
  { BIN: '970436', name: 'Vietcombank' },
  { BIN: '970422', name: 'MB Bank' },
  { BIN: '970407', name: 'Techcombank' },
  { BIN: '970418', name: 'BIDV' },
  { BIN: '970415', name: 'VietinBank' },
  { BIN: '970405', name: 'Agribank' },
  { BIN: '970416', name: 'ACB' },
  { BIN: '970432', name: 'VPBank' },
  { BIN: '970423', name: 'TPBank' },
  { BIN: '970403', name: 'Sacombank' },
  { BIN: '970437', name: 'HDBank' },
  { BIN: '970441', name: 'VIB' },
  { BIN: '970443', name: 'SHB' },
  { BIN: '970448', name: 'OCB' },
  { BIN: '970426', name: 'MSB' },
  { BIN: '970440', name: 'SeABank' },
  { BIN: '970431', name: 'Eximbank' },
  { BIN: '970449', name: 'LPBank' },
  { BIN: '970428', name: 'Nam A Bank' },
  { BIN: '970425', name: 'ABBANK' },
  { BIN: '970438', name: 'BaoViet Bank' },
  { BIN: '970409', name: 'Bac A Bank' },
  { BIN: '970412', name: 'PVcomBank' },
  { BIN: '970429', name: 'SCB' },
  { BIN: '970424', name: 'Shinhan Bank' },
  { BIN: '963388', name: 'Timo' },
  { BIN: '546034', name: 'CAKE' },
];
export const bankName = (BIN: string) => banks.find((bank) => bank.BIN === BIN)?.name ?? '';
export const plainName = (name: string) => name.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const field = (ID: string, value: string) => `${ID}${String(value.length).padStart(2, '0')}${value}`;
export function CRC16(text: string) {
  let sum = 0xffff;
  for (const char of text) {
    sum ^= char.charCodeAt(0) << 8;
    for (let bit = 0; bit < 8; bit++) sum = (sum & 0x8000 ? (sum << 1) ^ 0x1021 : sum << 1) & 0xffff;
  }
  return sum.toString(16).toUpperCase().padStart(4, '0');
}
export const maxNote = 25;
export function bankNote(text: string) {
  const plain = plainName(text);
  if (plain.length <= maxNote) return plain;
  const end = plain.lastIndexOf(' ', maxNote);
  return plain.slice(0, end > 0 ? end : maxNote);
}
export function transferCode({ BIN, number }: GiftAccount, { note = '', amount = 0, once = false }: { note?: string; amount?: number; once?: boolean } = {}) {
  const receiver = field('00', 'A000000727') + field('01', field('00', BIN) + field('01', number)) + field('02', 'QRIBFTTA');
  const message = bankNote(note);
  const price = amount > 0 ? field('54', String(Math.floor(amount))) : '';
  const body = field('00', '01') + field('01', once ? '12' : '11') + field('38', receiver) + field('53', '704') + price + field('58', 'VN') + (message ? field('62', field('08', message)) : '') + '6304';
  return body + CRC16(body);
}