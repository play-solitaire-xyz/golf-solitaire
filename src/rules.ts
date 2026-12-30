import { rankOf } from './cards';
import { Deal } from './deal';

// Two cards connect when they are one rank apart; suits do not matter.
// King and Ace do not connect, so nothing but a Queen goes on a King.
export function isNeighbour(a: string, b: string): boolean {
  return Math.abs(rankOf(a) - rankOf(b)) === 1;
}

// A column's top card can be played when it connects to the card in play.
export function canPlay(game: Deal, column: number): boolean {
  const top = game.columns[column].at(-1);
  const inPlay = game.waste.at(-1);
  return top !== undefined && inPlay !== undefined && isNeighbour(top, inPlay);
}

// Play the top card of a column onto the waste. Returns the new layout and
// leaves the old one untouched; null when the rules refuse the move.
export function play(game: Deal, column: number): Deal | null {
  if (!canPlay(game, column)) {
    return null;
  }
  const columns = game.columns.map((cards, i) => (i === column ? cards.slice(0, -1) : cards));
  return { columns, waste: [...game.waste, game.columns[column].at(-1)!], stock: game.stock };
}

// Turn the next stock card onto the waste. The stock is gone through once:
// null when it is empty, or when the game is already won.
export function turnStock(game: Deal): Deal | null {
  if (game.stock.length === 0 || isWon(game)) {
    return null;
  }
  return { columns: game.columns, waste: [...game.waste, game.stock.at(-1)!], stock: game.stock.slice(0, -1) };
}

// Won once all seven columns are empty.
export function isWon(game: Deal): boolean {
  return game.columns.every((cards) => cards.length === 0);
}

// Lost when nothing is left to do: the stock is empty, no column top connects
// to the card in play, and cards are still on the table.
export function isLost(game: Deal): boolean {
  return !isWon(game) && game.stock.length === 0 && !game.columns.some((_, column) => canPlay(game, column));
}
