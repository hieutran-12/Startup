import { request } from '@/app/_components/shared';
export type MusicSource = 'youTube';
export type Genre = 'wedding' | 'romantic' | 'cheerful' | 'instrumental' | 'birthday' | 'newYear' | 'christmas' | 'other';
export type FoundSongDTO = { source: MusicSource; sourceID: string; title: string; artist: string | null };
export type SongDTO = FoundSongDTO & { ID: string; genre: Genre };
export type LibrarySongDTO = SongDTO & { isEnabled: boolean; createdAt: string };
export const genres: { key: Genre; label: string }[] = [
  { key: 'wedding', label: 'Nhạc Cưới' },
  { key: 'romantic', label: 'Lãng Mạn' },
  { key: 'cheerful', label: 'Vui Tươi' },
  { key: 'instrumental', label: 'Không Lời' },
  { key: 'birthday', label: 'Sinh Nhật' },
  { key: 'newYear', label: 'Ngày Tết' },
  { key: 'christmas', label: 'Giáng Sinh' },
  { key: 'other', label: 'Khác' },
];
export const genreLabel = (genre: Genre) => genres.find((item) => item.key === genre)?.label ?? '';
export const thumbnailOf = ({ sourceID }: FoundSongDTO) => `https://i.ytimg.com/vi/${sourceID}/mqdefault.jpg`;
const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
export const matches = (song: FoundSongDTO, query: string) => plain(`${song.title} ${song.artist ?? ''}`).includes(plain(query.trim()));
export const musicService = {
  list: (include: string | null, signal?: AbortSignal) => request<SongDTO[]>(`/music${include ? `?include=${include}` : ''}`, { auth: false, signal }),
  library: (signal?: AbortSignal) => request<LibrarySongDTO[]>('/admin/music', { signal }),
  add: (URL: string) => request<LibrarySongDTO[]>('/admin/music', { method: 'POST', body: { URL } }),
  update: (ID: string, body: { title?: string; artist?: string | null; genre?: Genre; isEnabled?: boolean }) => request<LibrarySongDTO[]>(`/admin/music/${ID}`, { method: 'PATCH', body }),
  reorder: (songIDs: string[]) => request<LibrarySongDTO[]>('/admin/music/order', { method: 'PUT', body: { songIDs } }),
  remove: (ID: string) => request<LibrarySongDTO[]>(`/admin/music/${ID}`, { method: 'DELETE' }),
};