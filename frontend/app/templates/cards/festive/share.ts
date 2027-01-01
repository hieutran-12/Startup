function breakLines(pen: CanvasRenderingContext2D, text: string, room: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/[ \n]+/)) {
    const longer = line ? `${line} ${word}` : word;
    if (line && pen.measureText(longer).width > room) {
      lines.push(line);
      line = word;
    } else line = longer;
  }
  return line ? [...lines, line] : lines;
}
export function wrap(pen: CanvasRenderingContext2D, text: string, room: number) {
  const { length } = breakLines(pen, text, room);
  let tight = room;
  while (length > 1 && tight > 60 && breakLines(pen, text, tight - 20).length === length) tight -= 20;
  return breakLines(pen, text, tight);
}
export const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(src));
    image.src = src;
  });
export const toBlob = (canvas: HTMLCanvasElement) => new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('blob'))), 'image/jpeg', 0.92));
export async function shareImage({ blob, text, title, fileName, noun }: { blob: Blob | null; text: string; title: string; fileName: string; noun: string }): Promise<string | null> {
  const url = window.location.href;
  const file = blob && new File([blob], fileName, { type: 'image/jpeg' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], text, url });
      return null;
    }
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return null;
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') return null;
  }
  let saved = false;
  if (blob) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    saved = true;
  }
  const copied = await navigator.clipboard.writeText(`${text}\n${url}`).then(
    () => true,
    () => false,
  );
  if (saved) return copied ? `Đã Lưu ${noun} & Sao Chép Lời Nhắn. Gửi Bạn Bè Thôi!` : `Đã Lưu ${noun} Về Máy. Gửi Bạn Bè Thôi!`;
  return copied ? 'Đã Sao Chép Lời Nhắn & Đường Dẫn. Dán Vào Tin Nhắn Là Gửi Được Ngay.' : 'Chưa Chia Sẻ Được. Bạn Thử Lại Giúp Mình Nhé.';
}