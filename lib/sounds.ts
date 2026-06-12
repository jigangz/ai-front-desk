/** Tiny WebAudio front-desk sounds — no assets, fails silently. */

let ctx: AudioContext | null = null;

const getCtx = (): AudioContext | null => {
  if (typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ??
        (window as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
};

const tone = (
  freq: number,
  start: number,
  dur: number,
  peak: number,
  type: OscillatorType = "sine"
) => {
  const c = getCtx();
  if (!c) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = c.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(peak, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
};

/** the classic counter bell — ding! (new lead in the inbox) */
export const ding = () => {
  tone(2093, 0, 0.9, 0.06); // C7 strike
  tone(2637, 0, 0.7, 0.035); // E7 shimmer
  tone(3520, 0.005, 0.45, 0.018); // A7 overtone
};

/** soft tick when a lead field is captured */
export const tick = () => {
  tone(1318, 0, 0.09, 0.025, "triangle");
};
