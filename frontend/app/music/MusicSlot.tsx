'use client';
import { Button, Card, FileButton, Group, Stack, Text } from '@mantine/core';
import { SongCover, SongText, usePreview } from './SongPreview';
import { useCallAPI } from '@/app/_components/shared';
import { type SongDTO, musicService } from './API';
import { MusicLibrary } from './MusicLibrary';
import { useEffect, useState } from 'react';
import styles from './Songs.module.css';
const fetchSongs = (signal: AbortSignal, include: string | null) => musicService.list(include, signal).then((r) => r.data);
export function MusicSlot({ field, songID, fileURL, busy, disabled, onSong, onFile, onRemove }: { field: string; songID: string | null; fileURL: string | null; busy: boolean; disabled: boolean; onSong: (songID: string) => void; onFile: (file: File) => void; onRemove: (kind: 'song' | 'file') => void }) {
  const { data, run } = useCallAPI(fetchSongs);
  const [picking, setPicking] = useState(false);
  const preview = usePreview();
  useEffect(() => {
    void run(songID);
  }, [run, songID]);
  const songs = data ?? [];
  const song = songs.find((item) => item.ID === songID) ?? null;
  const missing = !!data && !!songID && !song;
  const using = song ? 'song' : fileURL ? 'file' : null;
  const locked = busy || disabled;
  const open = () => {
    preview.stop();
    setPicking(true);
  };
  const select = (next: SongDTO) => {
    setPicking(false);
    if (next.ID !== songID) onSong(next.ID);
  };
  return (
    <Card withBorder radius="md" padding="md" data-field={field}>
      <Stack gap="sm">
        <Text fw={600}>Nhạc Nền</Text>
        {song ? (
          <div className={styles.current}>
            <SongCover song={song} preview={preview} />
            <SongText song={song} preview={preview} />
          </div>
        ) : fileURL ? (
          <audio controls src={fileURL} style={{ width: '100%' }} />
        ) : (
          <Text fz="sm" c="dimmed">
            {missing ? 'Bài Đã Chọn Không Còn, Hãy Chọn Bài Khác' : 'Đang Dùng Nhạc Có Sẵn Của Thiệp'}
          </Text>
        )}
        <Group gap="xs">
          {songs.length > 0 && (
            <Button size="sm" loading={busy} disabled={disabled} onClick={open}>
              {song ? 'Đổi Bài' : 'Chọn Bài Hát'}
            </Button>
          )}
          <FileButton accept="audio/mpeg,.mp3" onChange={(file) => file && onFile(file)}>
            {(props) => (
              <Button {...props} size="sm" variant="light" disabled={locked}>
                Tải File MP3
              </Button>
            )}
          </FileButton>
          {using && (
            <Button size="sm" variant="subtle" color="red" disabled={locked} onClick={() => onRemove(using)}>
              {using === 'song' ? 'Bỏ Bài Này' : 'Xóa'}
            </Button>
          )}
        </Group>
      </Stack>
      <MusicLibrary opened={picking} onClose={() => setPicking(false)} songs={songs} selectedID={songID} onSelect={select} />
    </Card>
  );
}