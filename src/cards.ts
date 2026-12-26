// A card is named 'rank-of-suit', e.g. 'queen-of-hearts'. Golf ignores suits,
// so the rank is all the rules ever ask for.
export const SUITS = ['hearts', 'diamonds', 'clubs', 'spades'] as const;
export const RANKS = [
  'ace', 'two', 'three', 'four', 'five', 'six', 'seven',
  'eight', 'nine', 'ten', 'jack', 'queen', 'king',
] as const;

// The 52 card names in a fixed order, the starting point of every shuffle:
// suit by suit, each running two to king with the ace last. A deal number
// only means the same cards for everyone as long as this order never changes.
export function makeDeck(): string[] {
  const order = [...RANKS.slice(1), RANKS[0]];
  return SUITS.flatMap((suit) => order.map((rank) => `${rank}-of-${suit}`));
}

// Ace is 1, King is 13.
export function rankOf(card: string): number {
  return RANKS.indexOf(card.split('-of-')[0] as (typeof RANKS)[number]) + 1;
}
