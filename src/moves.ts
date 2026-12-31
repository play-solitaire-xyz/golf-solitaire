import { Deal } from './deal';
import { canPlay, isWon, play, turnStock } from './rules';

// A move is a column number (play its top card) or 'stock' (turn a card).
export type Move = number | 'stock';

// Every move the rules allow from a layout: the columns whose top card
// connects, left to right, then the stock if a card is left to turn.
// Empty exactly when the game is won or lost.
export function legalMoves(game: Deal): Move[] {
  const moves: Move[] = game.columns.map((_, column) => column).filter((column) => canPlay(game, column));
  if (game.stock.length > 0 && !isWon(game)) {
    moves.push('stock');
  }
  return moves;
}

// Make a move. Returns the new layout, or null when the rules refuse it.
export function apply(game: Deal, move: Move): Deal | null {
  return move === 'stock' ? turnStock(game) : play(game, move);
}
