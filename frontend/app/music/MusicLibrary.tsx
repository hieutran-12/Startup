'use client';
import { type Genre, type SongDTO, genreLabel, genres, matches } from './API';
import { IconCheck, IconSearch } from '@tabler/icons-react';
import { SongCover, SongText, usePreview } from './SongPreview';
import { Modal, Stack, Text, TextInput } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import styles from './Songs.module.css';
import { useState } from 'react';
type LibraryProps = { songs: SongDTO[]; selectedID: string | null; onSelect: (song: SongDTO) => void };
function Library({ songs, selectedID, onSelect }: LibraryProps) {
  const preview = usePreview();
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<Genre | null>(null);
  const used = genres.filter((item) => songs.some((song) => song.genre === item.key));
  const shown = songs.filter((song) => (!genre || song.genre === genre) && matches(song, query));
  return (
    <Stack gap="sm">
      <TextInput aria-label="Tìm Bài Hát" placeholder="Tìm Bài Hát, Ca Sĩ" size="md" leftSection={<IconSearch size={18} />} value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
      {used.length > 1 && (
        <div className={styles.chips} role="group" aria-label="Thể Loại">
          <button type="button" aria-pressed={!genre} onClick={() => setGenre(null)}>
            Tất Cả
          </button>
          {used.map((item) => (
            <button key={item.key} type="button" aria-pressed={genre === item.key} onClick={() => setGenre(item.key)}>
              {item.label}
            </button>
          ))}
        </div>
      )}
      {shown.length === 0 ? (
        <Text c="dimmed" ta="center" py="xl">
          Không Tìm Thấy Bài Nào
        </Text>
      ) : (
        <ul className={styles.list}>
          {shown.map((song) => {
            const chosen = song.ID === selectedID;
            return (
              <li key={song.ID} className={styles.row}>
                <SongCover song={song} preview={preview} />
                <button type="button" className={styles.pick} aria-pressed={chosen} aria-label={`Chọn ${song.title}`} onClick={() => onSelect(song)}>
                  <SongText song={song} note={genreLabel(song.genre)} preview={preview} />
                  <span className={styles.choose}>{chosen ? <IconCheck size={18} /> : 'Chọn'}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Stack>
  );
}
export function MusicLibrary({ opened, onClose, ...library }: LibraryProps & { opened: boolean; onClose: () => void }) {
  const phone = useMediaQuery('(max-width: 560px)');
  return (
    <Modal opened={opened} onClose={onClose} title="Chọn Nhạc Nền" size="lg" fullScreen={phone} zIndex={300}>
      <Library {...library} />
    </Modal>
  );
}