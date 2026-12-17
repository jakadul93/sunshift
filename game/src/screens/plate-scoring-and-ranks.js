export function computePlateVerdict(plateRecord, wingMode, clk, ch, list) {
  const victory = list.length > 0 && list.every((s) => s.found);
  const timeBonus = victory ? Math.round(clk.remainingSeconds * 12) : 0;
  const accuracyBonus = victory && clk.missCount === 0 ? 400 : 0;
  const r = clk.remainingSeconds / Math.max(1, clk.totalSeconds);
  const starsEarned = !victory ? 0 : clk.missCount <= 1 && r >= 0.34 ? 3 : r >= 0.16 ? 2 : 1;
  const rankGrade = !victory ? 'C' : starsEarned === 3 ? (clk.missCount === 0 ? 'S' : 'A') : starsEarned === 2 ? 'A' : 'B';
  return { plateRecord, wingMode, victory, starsEarned, rankGrade, totalScore: ch.score + timeBonus + accuracyBonus, timeBonus, accuracyBonus, remainingSeconds: clk.remainingSeconds, missCount: clk.missCount, duskEdgeFinds: ch.duskEdgeFinds, bestStreak: Math.max(1, ch.bestStreak), differencesList: list };
}
