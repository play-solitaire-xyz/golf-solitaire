import { makeDeck } from './cards';
import { mulberry32, shuffle } from './random';

export const COLUMNS = 7;
export const DEPTH = 5;

// A Golf layout. The last card of a column is its top, the last card of the
// waste is the one in play, and the last card of the stock is turned next.
export interface Deal {
  columns: string[][];
  waste: string[];
  stock: string[];
}

// Deal number -> layout: shuffle the deck with the number as the seed, lay
// seven columns of five row by row, put one card on the waste and leave the
// other 16 in the stock. The same number always gives the same cards.
export function deal(seed: number): Deal {
  const cards = shuffle(makeDeck(), mulberry32(seed));
  const columns: string[][] = Array.from({ length: COLUMNS }, () => []);
  let i = 0;
  for (let row = 0; row < DEPTH; row++) {
    for (const column of columns) {
      column.push(cards[i++]);
    }
  }
  return { columns, waste: [cards[i++]], stock: cards.slice(i) };
}
