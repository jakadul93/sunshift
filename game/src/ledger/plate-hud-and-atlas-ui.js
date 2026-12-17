/** Synchronizes top bezel labels, Day/Night pip track, Sundial readout & overlays. */
const DOM_KEYS = 'plateMeta,streakReadout,scoreReadout,muteToggleButton,ruleBannerText,remainingBig,remainingSplit,slipPips,sundialReadout,sundialSlider,hintButton,hintCountLabel,loupeButton,loupeStateLabel,codexButton,atlasButton,modeIndicatorStrip,whisperToast,twinPlateCanvas,midnightArcCanvas,codexOverlay,atlasOverlay,recapOverlay,titleOverlay'.split(',');
const toKebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export function collectAtelierDomNodes() {
  const dom = Object.fromEntries(DOM_KEYS.map((k) => [k, document.getElementById(toKebab(k))]));
  dom.muteButton = dom.muteToggleButton; dom.twinCanvas = dom.twinPlateCanvas;
  return dom;
}

export function syncAtelierHud(dom, s) {
  const { plateRecord: pl, wingMode: wg, counts: ct, differencesList: list = [], chainState: ch, hintState: hi, sundialLabel, sundialPercent, muted } = s;
  dom.plateMeta.textContent = `${pl.worldName} · Plate ${pl.plateNumber}/144 · ${wg.romanTag}`;
  dom.streakReadout.textContent = `STREAK x${Math.max(1, ch.streak)}`;
  dom.scoreReadout.textContent = ch.score.toLocaleString('en-US'); dom.muteButton.textContent = muted ? 'MUTE' : 'SFX';
  dom.ruleBannerText.textContent = wg.ruleBanner; dom.remainingBig.textContent = `${ct.remainingCount} LEFT`;
  dom.remainingSplit.textContent = `${ct.foundCount}/${ct.totalCount} FOUND · ${ct.dayRemaining} DAY · ${ct.nightRemaining} NIGHT`;
  const key = list.map((d) => `${d.phase[0]}${d.found ? 1 : 0}`).join('');
  if (dom.slipPips && dom.slipPips.dataset.k !== key) {
    dom.slipPips.dataset.k = key;
    dom.slipPips.innerHTML = list.map((d) => `<span class="pip ${d.phase === 'night' ? 'np' : 'dp'}${d.found ? ' ok' : ''}">${d.found ? '✓' : d.phase === 'night' ? '☽' : '☀'}</span>`).join('');
  }
  dom.sundialReadout.textContent = sundialLabel; if (document.activeElement !== dom.sundialSlider) dom.sundialSlider.value = String(Math.round(sundialPercent));
  dom.hintCountLabel.textContent = `H · ${hi.chargesLeft} left`; dom.hintButton.classList.toggle('on', Boolean(hi.activeTargetId));
  dom.loupeButton.classList.toggle('on', Boolean(hi.loupeEnabled)); dom.loupeStateLabel.textContent = hi.loupeEnabled ? 'Z · ACTIVE' : 'Z · 2.2x';
  dom.modeIndicatorStrip.textContent = wg.upperName;
}

export const showWhisperNotice = (dom, txt) => { dom.whisperToast.textContent = txt || ''; dom.whisperToast.classList.toggle('hid', !txt); };
export const setActiveOverlayScreen = (dom, nm) => ['codex', 'atlas', 'recap', 'title'].forEach((k) => dom[`${k}Overlay`].classList.toggle('hid', k !== nm));
