import type { Gpu } from './gpus';

interface Lineup {
  /** Also the address of the row on the GPU page, such as /gpus/#titans. */
  id: string;
  name: string;
  /**
   * Whether a card belongs here. The model, variant and box are the spreadsheet's own words.
   * The memory bus is not: the sync turns "256 x2" into "2 × 256-bit".
   */
  fits: (card: Gpu) => boolean;
}

/** The rows of the GPU page, in this order. To add a lineup, add a line. A card can be in several. */
const lineups: Lineup[] = [
  { id: 'legends', name: 'Legends', fits: ({ legend }) => legend },
  { id: 'titans', name: 'Titans', fits: ({ data }) => /\btitan/i.test(data.model) },
  { id: 'dual-gpu', name: 'Dual-GPU', fits: ({ data }) => /^2 ×/.test(data.memoryBus ?? '') },
  { id: 'republic-of-gamers', name: 'Republic of Gamers', fits: inVariant(/\bROG\b|republic of gamers/i) },
  { id: 'hall-of-fame', name: 'Hall of Fame', fits: inVariant(/\bHOF\b|hall of fame/i) },
  { id: 'lightning', name: 'Lightning', fits: inVariant(/\blightning\b/i) },
  { id: 'twin-frozr', name: 'Twin Frozr', fits: inVariant(/\btwin frozr\b/i) },
  { id: 'complete-in-box', name: 'Complete in Box', fits: ({ data }) => /^complete in box$/i.test(data.box ?? '') },
  { id: 'reference-designs', name: 'Reference Designs', fits: inVariant(/\bfounders? edition\b|\breference\b/i) },
  { id: 'low-profile', name: 'Low Profile', fits: inVariant(/\blow[ -]profile\b/i) },
];

/** The last row: every card that is in no other row, so none is missing from the page. */
export const others = { id: 'others', name: 'Others' };

function inVariant(words: RegExp) {
  return ({ data }: Gpu) => words.test(data.variant ?? '');
}

/** The rows to show with their cards. A lineup needs two cards, but Others also shows a single one. */
export function getLineups(cards: Gpu[]) {
  const rows = lineups
    .map(({ id, name, fits }) => ({ id, name, cards: cards.filter(fits) }))
    .filter((row) => row.cards.length >= 2);
  const rest = cards.filter((card) => !rows.some((row) => row.cards.includes(card)));
  return rest.length > 0 ? [...rows, { ...others, cards: rest }] : rows;
}
