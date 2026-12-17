/** Aggregates all 6 escalating Wing Modes, unlock gates & daily challenge plate index. */
import { CLEAR_EQUINOX_MODE } from '../modes/clear-equinox-mode.js';
import { LOOKING_GLASS_DUSK_MODE } from '../modes/looking-glass-dusk-mode.js';
import { ECLIPSE_LANTERN_MODE } from '../modes/eclipse-lantern-mode.js';
import { HIGH_SOLSTICE_MODE } from '../modes/high-solstice-mode.js';
import { INVERTED_SKY_MODE } from '../modes/inverted-sky-mode.js';
import { FOUR_WATCH_SPLIT_MODE } from '../modes/four-watch-split-mode.js';

export const CAMPAIGN_WINGS = [CLEAR_EQUINOX_MODE, LOOKING_GLASS_DUSK_MODE, ECLIPSE_LANTERN_MODE, HIGH_SOLSTICE_MODE, INVERTED_SKY_MODE, FOUR_WATCH_SPLIT_MODE];
export const WING_BY_ID = Object.fromEntries(CAMPAIGN_WINGS.map((w) => [w.id, w]));
export const WING_UNLOCK_REQUIREMENTS = [0, 0, 0, 0, 0, 60];
export const getWingByIndex = (i) => CAMPAIGN_WINGS[Math.max(0, Math.min(5, i))];
export const isWingUnlocked = (i, n) => n >= (WING_UNLOCK_REQUIREMENTS[i] || 0);
export const computeDailyPlateIndex = (d = new Date()) => ((d.getUTCFullYear() * 372 + (d.getUTCMonth() + 1) * 31 + d.getUTCDate()) % 144) + 1;
export function summarizeCampaignProgress(m) { const provedCount = Object.keys(m || {}).length; const unlockedWings = CAMPAIGN_WINGS.filter((_, i) => isWingUnlocked(i, provedCount)).length; return { provedCount, totalWings: 6, unlockedWings, nextUnlockAt: unlockedWings < 6 ? WING_UNLOCK_REQUIREMENTS[unlockedWings] : null }; }
