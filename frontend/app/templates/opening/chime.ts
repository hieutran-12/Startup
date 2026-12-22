// Chuông Web Audio khi mở thiệp (tổng hợp bằng oscillator, không có file âm thanh). Cùng thông số bản gốc. Mọi lỗi đều bị nuốt.
type Ctx = typeof AudioContext;
export function chime(win: Window) {
  try {
    const AC: Ctx | undefined = (win as unknown as { AudioContext?: Ctx; webkitAudioContext?: Ctx }).AudioContext ?? (win as unknown as { webkitAudioContext?: Ctx }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const t0 = ctx.currentTime;
    const tone = (freq: number, start: number, peak: number, attack: number, length: number) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(peak, start + attack);
      g.gain.exponentialRampToValueAtTime(0.001, start + length);
      o.start(start);
      o.stop(start + length);
    };
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, t0 + 0.1 * i, 0.035 - 0.005 * i, 0.01, 1.8));
    [1567.98, 2093].forEach((f, i) => tone(f, t0 + 0.35 + 0.1 * i, 0.015, 0.02, 1.2));
    const pad = ctx.createOscillator();
    const padGain = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    pad.connect(lp);
    lp.connect(padGain);
    padGain.connect(ctx.destination);
    pad.type = 'sine';
    pad.frequency.setValueAtTime(261.63, t0);
    lp.type = 'lowpass';
    lp.frequency.value = 400;
    padGain.gain.setValueAtTime(0, t0);
    padGain.gain.linearRampToValueAtTime(0.025, t0 + 0.4);
    padGain.gain.setValueAtTime(0.02, t0 + 1);
    padGain.gain.exponentialRampToValueAtTime(0.001, t0 + 2.5);
    pad.start(t0);
    pad.stop(t0 + 2.5);
    win.setTimeout(() => {
      [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => {
        const s = ctx.currentTime + 0.06 * i;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.type = 'sine';
        o.frequency.setValueAtTime(f, s);
        g.gain.setValueAtTime(0, ctx.currentTime);
        g.gain.linearRampToValueAtTime(0.025, s + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, s + 0.6);
        o.start(s);
        o.stop(s + 0.6);
      });
    }, 1200);
  } catch {
    /* trình duyệt chặn âm thanh: bỏ qua */
  }
}
