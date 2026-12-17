/** Web Audio API procedural sound synthesizer: escalating chimes, brass stamp, sundial tick, bell toll. */
export function createSunshiftAudioSynth() {
  const st = { ctx: null, muted: false, tick: 0 };
  const getCtx = () => {
    if (st.muted) return null;
    if (!st.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; st.ctx = new C(); }
    if (st.ctx.state === 'suspended') st.ctx.resume().catch(() => {});
    return st.ctx;
  };
  function tone(fq, dur, tp, pk, dly = 0, sl = null) {
    const ac = getCtx(); if (!ac) return;
    const t0 = ac.currentTime + dly; const osc = ac.createOscillator(); const g = ac.createGain();
    osc.type = tp; osc.frequency.setValueAtTime(fq, t0); if (sl) osc.frequency.exponentialRampToValueAtTime(sl, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(pk, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(ac.destination); osc.start(t0); osc.stop(t0 + dur + 0.02);
  }
  return {
    playFindStampChime(sk, ng, dk) {
      const hz = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66][Math.min(6, Math.max(0, sk - 1))];
      tone(135, 0.11, 'triangle', 0.16, 0, 72); tone(hz, 0.34, ng ? 'sine' : 'triangle', 0.14, 0.02); tone(hz * 1.5, 0.42, 'sine', 0.09, 0.08);
      if (dk) tone(hz * 2, 0.52, 'sine', 0.11, 0.14);
    },
    playMissThud: () => { tone(150, 0.16, 'sawtooth', 0.09, 0, 82); tone(112, 0.18, 'triangle', 0.08, 0.04, 68); },
    playSundialRatchet: () => { const now = performance.now(); if (now - st.tick >= 75) { st.tick = now; tone(940, 0.035, 'triangle', 0.035, 0, 620); } },
    playFireflyTwinkle: () => { tone(880, 0.22, 'sine', 0.09, 0); tone(1174.66, 0.24, 'sine', 0.08, 0.09); tone(1567.98, 0.34, 'sine', 0.09, 0.18); },
    playMidnightBellToll: () => { tone(220, 1.15, 'sine', 0.16, 0, 214); tone(440, 0.85, 'triangle', 0.07, 0.01, 434); },
    playVictoryFanfare: () => [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => tone(hz, 0.5, 'triangle', 0.13, i * 0.09)),
    toggleMuted: () => (st.muted = !st.muted), isMuted: () => st.muted,
  };
}
