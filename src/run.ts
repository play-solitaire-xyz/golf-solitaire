import { rankOf } from './cards';
import { DEPTH } from './deal';

// The longest run that can be played from the card `from` through the columns
// as they stand: each card one rank from the last, and playing a card exposes
// the one under it. The stock is not touched.
//
// The best run from a position depends only on the column heights and the
// last rank, so each such state is solved once: at most (DEPTH + 1)^7 x 13
// states, instead of every ordering of every run.
export function longestRun(from: string, columns: string[][]): string[] {
  const memo = new Map<number, string[]>();
  const walk = (lastRank: number, heights: number[]): string[] => {
    const key = heights.reduce((k, h) => k * (DEPTH + 1) + h, 0) * 14 + lastRank;
    const known = memo.get(key);
    if (known) {
      return known;
    }
    let best: string[] = [];
    heights.forEach((height, i) => {
      const top = height > 0 ? columns[i][height - 1] : undefined;
      if (top !== undefined && Math.abs(rankOf(top) - lastRank) === 1) {
        const rest = walk(rankOf(top), heights.map((h, j) => (j === i ? h - 1 : h)));
        if (rest.length + 1 > best.length) {
          best = [top, ...rest];
        }
      }
    });
    memo.set(key, best);
    return best;
  };
  return walk(rankOf(from), columns.map((cards) => cards.length));
}
