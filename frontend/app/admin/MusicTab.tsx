'use client';
import { type Genre, type LibrarySongDTO, genreLabel, genres, matches, musicService } from '@/app/music/API';
import { ActionIcon, Alert, Button, Group, Modal, Select, Skeleton, Stack, Switch, Text, TextInput } from '@mantine/core';
import { DndContext, type DragEndEvent, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { type Preview, SongCover, SongText, usePreview } from '@/app/music/SongPreview';
import { IconBrandYoutube, IconGripVertical, IconPencil, IconSearch, IconTrash } from '@tabler/icons-react';
import { getErrorMessage, useCallAPI, useConfirm } from '@/app/_components/shared';
import { type ClipboardEvent, type FormEvent, useEffect, useState } from 'react';
import styles from '@/app/music/Songs.module.css';
import { CSS } from '@dnd-kit/utilities';
type SongFields = { title: string; artist: string; genre: Genre };
const fetchLibrary = (signal: AbortSignal) => musicService.library(signal).then((r) => r.data);
const looksLikeLink = (text: string) => /^(https?:\/\/)?([\w-]+\.)*(youtube\.com|youtu\.be)\/\S+$/i.test(text);
const bodyOf = ({ title, artist, genre }: SongFields) => ({ title: title.trim(), artist: artist.trim() || null, genre });
function FieldInputs({ value, onChange }: { value: SongFields; onChange: (value: SongFields) => void }) {
  return (
    <>
      <TextInput label="Tên Bài Hát" maxLength={120} required value={value.title} onChange={(e) => onChange({ ...value, title: e.currentTarget.value })} />
      <Group grow align="flex-start">
        <TextInput label="Ca Sĩ" maxLength={120} value={value.artist} onChange={(e) => onChange({ ...value, artist: e.currentTarget.value })} />
        <Select label="Thể Loại" allowDeselect={false} data={genres.map((item) => ({ value: item.key, label: item.label }))} value={value.genre} onChange={(next) => next && onChange({ ...value, genre: next as Genre })} />
      </Group>
    </>
  );
}
function AddSong({ onSaved }: { onSaved: (songs: LibrarySongDTO[]) => void }) {
  const [link, setLink] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const add = async (text: string) => {
    if (saving || !text) return;
    setSaving(true);
    setError(null);
    try {
      const { data } = await musicService.add(text);
      setLink('');
      onSaved(data);
    } catch (err) {
      setError(err);
    } finally {
      setSaving(false);
    }
  };
  const paste = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData('text').trim();
    if (!looksLikeLink(text)) return;
    e.preventDefault();
    setLink(text);
    void add(text);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void add(link.trim());
  };
  return (
    <form onSubmit={submit}>
      <Stack gap="sm">
        <Group align="flex-end" gap="sm" wrap="nowrap">
          <TextInput
            label="Link YouTube"
            placeholder="https://www.youtube.com/watch?v=…"
            inputMode="url"
            autoComplete="off"
            leftSection={<IconBrandYoutube size={18} />}
            style={{ flex: 1 }}
            readOnly={saving}
            value={link}
            onPaste={paste}
            onChange={(e) => {
              setLink(e.currentTarget.value);
              setError(null);
            }}
          />
          <Button type="submit" color="pink" loading={saving} disabled={!link.trim()}>
            Thêm
          </Button>
        </Group>
        {!!error && <Alert color="red">{getErrorMessage(error)}</Alert>}
      </Stack>
    </form>
  );
}
function EditSong({ song, onClose, onSaved }: { song: LibrarySongDTO; onClose: () => void; onSaved: (songs: LibrarySongDTO[]) => void }) {
  const [fields, setFields] = useState<SongFields>({ title: song.title, artist: song.artist ?? '', genre: song.genre });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      onSaved((await musicService.update(song.ID, bodyOf(fields))).data);
      onClose();
    } catch (err) {
      setError(err);
      setSaving(false);
    }
  };
  return (
    <form onSubmit={submit}>
      <Stack gap="md">
        <FieldInputs value={fields} onChange={setFields} />
        {!!error && <Alert color="red">{getErrorMessage(error)}</Alert>}
        <Group justify="flex-end" gap="sm">
          <Button variant="default" onClick={onClose}>
            Hủy
          </Button>
          <Button type="submit" color="pink" loading={saving} disabled={!fields.title.trim()}>
            Lưu
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
function SongRow({ song, preview, sortable, busy, onToggle, onEdit, onRemove }: { song: LibrarySongDTO; preview: Preview; sortable: boolean; busy: boolean; onToggle: (isEnabled: boolean) => void; onEdit: () => void; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: song.ID, disabled: !sortable || busy });
  return (
    <li ref={setNodeRef} className={`${styles.row} ${styles.admin}`} style={{ transform: CSS.Translate.toString(transform), transition, position: 'relative', zIndex: isDragging ? 1 : undefined, opacity: isDragging ? 0.7 : 1 }}>
      <button type="button" ref={setActivatorNodeRef} {...attributes} {...listeners} className={styles.grip} disabled={!sortable || busy} aria-label={`Đổi Vị Trí ${song.title}`}>
        <IconGripVertical size={18} />
      </button>
      <div className={`${styles.info} ${song.isEnabled ? '' : styles.off}`}>
        <SongCover song={song} preview={preview} />
        <SongText song={song} note={genreLabel(song.genre)} preview={preview} />
      </div>
      <div className={styles.tools}>
        <Switch color="pink" checked={song.isEnabled} disabled={busy} aria-label={`Cho Khách Chọn ${song.title}`} onChange={(e) => onToggle(e.currentTarget.checked)} />
        <ActionIcon variant="subtle" color="pink" size={40} disabled={busy} aria-label={`Sửa ${song.title}`} onClick={onEdit}>
          <IconPencil size={18} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="red" size={40} disabled={busy} aria-label={`Xóa ${song.title}`} onClick={onRemove}>
          <IconTrash size={18} />
        </ActionIcon>
      </div>
    </li>
  );
}
export function MusicTab() {
  const confirm = useConfirm();
  const preview = usePreview();
  const { data, error: loadError, run: load } = useCallAPI(fetchLibrary);
  const [songs, setSongs] = useState<LibrarySongDTO[] | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<LibrarySongDTO | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  useEffect(() => {
    void load();
  }, [load]);
  useEffect(() => {
    if (data) setSongs(data);
  }, [data]);
  const all = songs ?? [];
  const shown = all.filter((song) => matches(song, query));
  const save = async (next: LibrarySongDTO[], fn: () => Promise<{ data: LibrarySongDTO[] }>) => {
    setSongs(next);
    setBusy(true);
    setError(null);
    try {
      setSongs((await fn()).data);
    } catch (err) {
      setError(err);
      setSongs(all);
      void load();
    } finally {
      setBusy(false);
    }
  };
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const at = (ID: string | number) => all.findIndex((song) => song.ID === ID);
    const next = arrayMove(all, at(active.id), at(over.id));
    void save(next, () => musicService.reorder(next.map((song) => song.ID)));
  };
  const remove = async (song: LibrarySongDTO) => {
    if (!(await confirm({ title: 'Xóa Bài Này?', message: `“${song.title}” Sẽ Bị Xóa Khỏi Danh Sách. Thiệp Đang Dùng Bài Này Sẽ Chuyển Về Nhạc Có Sẵn. Muốn Thiệp Cũ Vẫn Giữ Bài Thì Chỉ Cần Tắt Đi`, confirmLabel: 'Xóa', color: 'red' }))) return;
    if (preview.sourceID === song.sourceID) preview.stop();
    await save(all.filter((item) => item.ID !== song.ID), () => musicService.remove(song.ID));
  };
  return (
    <Stack gap="lg">
      <AddSong onSaved={setSongs} />
      {!!error && <Alert color="red">{getErrorMessage(error)}</Alert>}
      {loadError ? (
        <Alert color="red">{getErrorMessage(loadError)}</Alert>
      ) : !songs ? (
        <Skeleton h={240} radius="md" />
      ) : all.length === 0 ? (
        <Text c="dimmed" ta="center" py="xl">
          Chưa Có Bài Nào
        </Text>
      ) : (
        <div>
          <Group justify="space-between" gap="sm">
            <Text fz="sm" c="dimmed">
              {all.length} Bài, Khách Đang Chọn Được {all.filter((song) => song.isEnabled).length} Bài
            </Text>
            <TextInput aria-label="Tìm Trong Danh Sách" placeholder="Tìm Bài Hát, Ca Sĩ" leftSection={<IconSearch size={16} />} value={query} onChange={(e) => setQuery(e.currentTarget.value)} w={240} />
          </Group>
          {shown.length === 0 ? (
            <Text c="dimmed" ta="center" py="xl">
              Không Tìm Thấy Bài Nào
            </Text>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
              <SortableContext items={shown.map((song) => song.ID)} strategy={verticalListSortingStrategy}>
                <ul className={styles.list}>
                  {shown.map((song) => (
                    <SongRow
                      key={song.ID}
                      song={song}
                      preview={preview}
                      sortable={!query.trim()}
                      busy={busy}
                      onToggle={(isEnabled) => void save(all.map((item) => (item.ID === song.ID ? { ...item, isEnabled } : item)), () => musicService.update(song.ID, { isEnabled }))}
                      onEdit={() => setEditing(song)}
                      onRemove={() => void remove(song)}
                    />
                  ))}
                </ul>
              </SortableContext>
            </DndContext>
          )}
        </div>
      )}
      <Modal opened={!!editing} onClose={() => setEditing(null)} title="Sửa Bài Hát">
        {editing && <EditSong key={editing.ID} song={editing} onClose={() => setEditing(null)} onSaved={setSongs} />}
      </Modal>
    </Stack>
  );
}