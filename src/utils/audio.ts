// Lightweight, muteable Web Audio API sound effects (zero external MP3 assets!)

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration + 0.02);
}

export const sfx = {
  click(enabled: boolean) {
    if (!enabled) return;
    tone(520, 0.07, 'triangle', 0.06);
  },
  correct(enabled: boolean) {
    if (!enabled) return;
    tone(523.25, 0.14, 'triangle', 0.09, 0);
    tone(659.25, 0.14, 'triangle', 0.09, 0.08);
    tone(783.99, 0.24, 'triangle', 0.09, 0.16);
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    tone(240, 0.16, 'sawtooth', 0.045, 0);
    tone(190, 0.22, 'sawtooth', 0.04, 0.11);
  },
  unlock(enabled: boolean) {
    if (!enabled) return;
    tone(440, 0.12, 'sine', 0.09, 0);
    tone(554.37, 0.12, 'sine', 0.09, 0.07);
    tone(659.25, 0.14, 'sine', 0.09, 0.14);
    tone(880, 0.32, 'triangle', 0.1, 0.22);
  },
  dice(enabled: boolean) {
    if (!enabled) return;
    for (let i = 0; i < 4; i++) {
      tone(280 + i * 70, 0.06, 'square', 0.03, i * 0.065);
    }
  },
  tick(enabled: boolean) {
    if (!enabled) return;
    tone(900, 0.04, 'sine', 0.03);
  },
};
