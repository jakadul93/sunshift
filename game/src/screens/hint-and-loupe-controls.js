export function bindAtelierInputControls(dom, h) {
  const held = new Set();
  const keys = { h: h.onTriggerHint, z: h.onToggleLoupe, c: h.onToggleCodex, a: h.onToggleAtlas, m: h.onToggleMute, r: h.onRestartPlate };
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'q' || e.key === 'ArrowLeft') held.add('left');
    else if (k === 'e' || e.key === 'ArrowRight') held.add('right');
    else if (e.key === 'Escape') h.onCloseOverlays();
    else keys[k]?.();
  });
  window.addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); if (k === 'q' || e.key === 'ArrowLeft') held.delete('left'); else if (k === 'e' || e.key === 'ArrowRight') held.delete('right'); });
  dom.sundialSlider.addEventListener('input', (e) => h.onSundialSlider((Number(e.target.value) || 0) / 100));
  for (const [el, fn] of [[dom.hintButton, h.onTriggerHint], [dom.loupeButton, h.onToggleLoupe], [dom.codexButton, h.onToggleCodex], [dom.atlasButton, h.onToggleAtlas], [dom.muteButton, h.onToggleMute]]) el.addEventListener('click', fn);
  const pt = (e) => { const r = dom.twinCanvas.getBoundingClientRect(); return [(e.clientX - r.left) * (dom.twinCanvas.width / Math.max(1, r.width)), (e.clientY - r.top) * (dom.twinCanvas.height / Math.max(1, r.height))]; };
  dom.twinCanvas.addEventListener('pointerdown', (e) => h.onCanvasClick(...pt(e)));
  dom.twinCanvas.addEventListener('pointermove', (e) => h.onCanvasHover(...pt(e)));
  dom.twinCanvas.addEventListener('pointerleave', h.onCanvasLeave);
  return { getHeldDirection: () => (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0) };
}
