// Tiếng chuông & tiếng xu tổng hợp bằng Web Audio, chỉ kêu sau khi khách đã chạm; mọi lỗi đều bỏ qua
let context: AudioContext | null = null;
export function tone(win: Window, notes: [frequency: number, at: number, peak: number, length: number][]) {
  try {
    const Audio = (win as Window & typeof globalThis).AudioContext;
    if (!Audio) return;
    if (!context || context.state === 'closed') context = new Audio();
    if (context.state === 'suspended') void context.resume().catch(() => undefined);
    const now = context.currentTime;
    for (const [frequency, at, peak, length] of notes) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, now + at);
      gain.gain.linearRampToValueAtTime(peak, now + at + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + at + length);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now + at);
      oscillator.stop(now + at + length);
    }
  } catch {
    /* trình duyệt chặn âm thanh */
  }
}
export const ringBell = (win: Window) => tone(win, [0, 0.13, 0.27].flatMap((at) => [[2093, at, 0.03, 0.7], [2794, at, 0.014, 0.5]] as [number, number, number, number][]));
export const ringCoin = (win: Window) => tone(win, [[1319, 0, 0.025, 0.12], [1760, 0.06, 0.03, 0.3]]);
export const ringPrize = (win: Window) => tone(win, [523, 659, 784, 1047, 1319].map((note, i) => [note, i * 0.09, 0.04, 1.1] as [number, number, number, number]));
export function buzz(win: Window, pattern: number | number[]) {
  try {
    win.navigator.vibrate?.(pattern);
  } catch {
    /* máy không rung được */
  }
}
