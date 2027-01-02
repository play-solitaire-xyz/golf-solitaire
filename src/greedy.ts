import { Deal } from './deal';
import { apply, Move } from './moves';
import { longestRun } from './run';

// Play a layout the simple way: whenever a column top connects, play the
// longest run open from the card in play (leftmost first on a tie), otherwise
// turn the stock. Returns the moves made and the layout the game ends on.
//
// Not a solver: it never looks at the stock, so it loses deals that can be
// won. It is the baseline a solver has to beat.
export function playGreedy(start: Deal): { moves: Move[]; end: Deal } {
  const moves: Move[] = [];
  let game = start;
  for (;;) {
    const run = longestRun(game.waste.at(-1)!, game.columns);
    const steps: Move[] = run.length > 0 ? run.map((card) => columnOf(game, card)) : ['stock'];
    for (const move of steps) {
      const next = apply(game, move);
      if (next === null) {
        return { moves, end: game };
      }
      moves.push(move);
      game = next;
    }
  }
}

// The run names cards, a move names a column. Every card name is unique, so
// exactly one column holds it.
function columnOf(game: Deal, card: string): number {
  return game.columns.findIndex((cards) => cards.includes(card));
}
