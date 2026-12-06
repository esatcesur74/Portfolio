let ctx: AudioContext | null = null;
let enabled = true;

export function setSound(on: boolean) {
  enabled = on;
}

export function isSoundOn() {
  return enabled;
}

function audio() {
  if (!enabled || typeof window === "undefined") return null;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Soft POS tone: sine plus a quiet 2nd harmonic, short attack and release. */
function tone(c: AudioContext, freq: number, at: number, dur: number, vol: number) {
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(vol, at + 0.004);
  g.gain.setValueAtTime(vol, at + Math.max(0.005, dur - 0.02));
  g.gain.linearRampToValueAtTime(0, at + dur);
  g.connect(c.destination);
  for (const [k, gain] of [[1, 1], [2, 0.15]] as const) {
    const o = c.createOscillator();
    const og = c.createGain();
    o.type = "sine";
    o.frequency.value = freq * k;
    og.gain.value = gain;
    o.connect(og).connect(g);
    o.start(at);
    o.stop(at + dur + 0.02);
  }
}

/** Single soft beep. Only plays after a user gesture (browser autoplay rules). */
export function beep(freq = 1760, dur = 0.06, vol = 0.05) {
  try {
    const c = audio();
    if (c) tone(c, freq, c.currentTime, dur, vol);
  } catch {
    /* audio not available */
  }
}

/** Two-step soft POS chime ("bip-bip"), used when a scan completes. */
export function chime(vol = 0.05) {
  try {
    const c = audio();
    if (!c) return;
    const t = c.currentTime;
    tone(c, 1760, t, 0.06, vol);
    tone(c, 2350, t + 0.09, 0.08, vol);
  } catch {
    /* audio not available */
  }
}
