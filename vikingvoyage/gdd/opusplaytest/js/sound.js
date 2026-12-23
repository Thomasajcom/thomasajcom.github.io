/* Every sound is made on the spot; there are no audio files. Placeholder
 * audio: the design has no audio direction yet. */
let ctx, out, noise, on = true, sea;
const T = () => ctx.currentTime;
export function wake() {
  if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  out = ctx.createGain(); out.gain.value = on ? 0.55 : 0; const c = ctx.createDynamicsCompressor(); out.connect(c); c.connect(ctx.destination);
  noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  for (const [f, g, lfo] of [[340, 0.12, 0.11], [900, 0.035, 0.07]]) { const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; const b = ctx.createBiquadFilter(); b.type = "lowpass"; b.frequency.value = f; const a = ctx.createGain(); a.gain.value = g; const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = lfo; og.gain.value = g * 0.6; o.connect(og); og.connect(a.gain); o.start(); s.connect(b); b.connect(a); a.connect(out); s.start(); }
}
export const setSound = (v) => { on = v; if (out) out.gain.setTargetAtTime(v ? 0.55 : 0, T(), 0.05); };
function env(g, a, peak, d, t = T()) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function hiss(type, f0, f1, q, a, peak, d, t = T()) { const s = ctx.createBufferSource(); s.buffer = noise; const b = ctx.createBiquadFilter(); b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + a + d); const g = ctx.createGain(); env(g, a, peak, d, t); s.connect(b); b.connect(g); g.connect(out); s.start(t, Math.random() * 2); s.stop(t + a + d + 0.05); }
function tone(type, f0, f1, a, peak, d, t = T()) { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + a + d); const g = ctx.createGain(); env(g, a, peak, d, t); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + d + 0.05); }
const S = {
  card() { hiss("bandpass", 2600, 900, 1.2, 0.005, 0.22, 0.09); }, hover() { hiss("bandpass", 3600, 3000, 3, 0.003, 0.035, 0.03); },
  arrow() { for (let i = 0; i < 4; i++) hiss("bandpass", 1500, 3600, 5, 0.03, 0.2, 0.2, T() + i * 0.05); }, throw() { for (let i = 0; i < 3; i++) hiss("bandpass", 420, 900, 3, 0.05, 0.35, 0.2, T() + i * 0.07); },
  wood() { tone("triangle", 150, 48, 0.002, 0.75, 0.2); hiss("bandpass", 1300, 300, 1.2, 0.002, 0.65, 0.13); hiss("highpass", 2600, 1200, 1, 0.002, 0.2, 0.06, T() + 0.04); },
  big() { tone("sine", 100, 28, 0.003, 1, 0.5); S.wood(); hiss("lowpass", 900, 120, 0.7, 0.004, 0.8, 0.45); }, cloth() { hiss("bandpass", 1900, 700, 0.8, 0.02, 0.42, 0.26); }, splash() { hiss("lowpass", 2400, 300, 0.7, 0.05, 0.5, 0.7); },
  shield() { for (let i = 0; i < 3; i++) { tone("triangle", 230 - i * 20, 90, 0.002, 0.4, 0.09, T() + i * 0.05); hiss("bandpass", 900, 500, 2, 0.002, 0.25, 0.06, T() + i * 0.05); } }, mend() { for (let i = 0; i < 3; i++) { tone("square", 620, 300, 0.001, 0.09, 0.05, T() + i * 0.15); tone("triangle", 210, 110, 0.002, 0.4, 0.07, T() + i * 0.15); } },
  fire() { hiss("bandpass", 700, 1500, 0.6, 0.12, 0.35, 0.8); }, horn() { for (const [f, p] of [[98, 0.3], [147, 0.14], [196, 0.1]]) { const t = T(), o = ctx.createOscillator(), g = ctx.createGain(), b = ctx.createBiquadFilter(); o.type = "sawtooth"; o.frequency.setValueAtTime(f * 0.94, t); o.frequency.linearRampToValueAtTime(f, t + 0.16); b.type = "lowpass"; b.frequency.setValueAtTime(200, t); b.frequency.linearRampToValueAtTime(1100, t + 0.4); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(p, t + 0.18); g.gain.linearRampToValueAtTime(0.0001, t + 1.15); o.connect(b); b.connect(g); g.connect(out); o.start(t); o.stop(t + 1.2); } },
  shout() { for (let i = 0; i < 6; i++) { const f = 120 + Math.random() * 90; tone("sawtooth", f, f * 0.8, 0.05, 0.05, 0.3, T() + Math.random() * 0.07); } hiss("bandpass", 650, 480, 2.5, 0.05, 0.5, 0.32); }, dice() { for (let i = 0; i < 6; i++) { const t = T() + i * 0.075 + Math.random() * 0.02; hiss("bandpass", 2200 + Math.random() * 1500, 1600, 6, 0.001, 0.32 - i * 0.03, 0.03, t); } },
  good() { [392, 523].forEach((f, i) => tone("triangle", f, f, 0.01, 0.16, 0.35, T() + i * 0.08)); }, great() { [392, 523, 659, 784].forEach((f, i) => tone("triangle", f, f, 0.01, 0.17, 0.5, T() + i * 0.075)); }, none() { tone("triangle", 180, 150, 0.01, 0.12, 0.16); },
  drum() { tone("sine", 95, 42, 0.003, 0.9, 0.28); hiss("lowpass", 500, 150, 1, 0.002, 0.3, 0.08); }, win() { S.horn(); [262, 330, 392, 523].forEach((f, i) => tone("triangle", f, f, 0.03, 0.13, 1.1, T() + 0.25 + i * 0.13)); }, lose() { [220, 196, 165, 131].forEach((f, i) => tone("triangle", f, f * 0.98, 0.05, 0.16, 1.1, T() + i * 0.3)); S.splash(); }
};
export function sfx(n) { if (ctx && on && S[n]) try { S[n](); } catch {} }
