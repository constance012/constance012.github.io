import type { Gpu } from './gpus';

interface Lineup {
  /** Also the address of the row on the GPU page, such as /gpus/#titans. */
  id: string;
  name: string;
  /** One sentence below the name. Like a card's summary, it says what the lineup means in GPU history. */
  about: string;
  /**
   * Whether a card belongs here. The model, variant and box are the spreadsheet's own words.
   * The memory bus is not: the sync turns "256 x2" into "2 × 256-bit".
   */
  fits: (card: Gpu) => boolean;
}

/** The rows of the GPU page, in this order. To add a lineup, add it here. A card can be in several. */
const lineups: Lineup[] = [
  {
    id: 'legends',
    name: 'Legends',
    about: 'Cards people still talk about, for the ideas they started or the years they lasted.',
    fits: ({ legend }) => legend,
  },
  {
    id: 'titans',
    name: 'Titans',
    about: "NVIDIA's most ambitious flagships, in a line named after the Titan supercomputer.",
    fits: ({ data }) => /\btitan/i.test(data.model),
  },
  {
    id: 'dual-gpu',
    name: 'Dual-GPU',
    about: 'A rare and unusual breed that has always caught the eye of collectors.',
    fits: ({ data }) => /^2 ×/.test(data.memoryBus ?? ''),
  },
  {
    id: 'republic-of-gamers',
    name: 'Republic of Gamers',
    about: "ASUS's flagship line and proudest work since 2006, made “For Those Who Dare”.",
    fits: inVariant(/\bROG\b|republic of gamers/i),
  },
  {
    id: 'hall-of-fame',
    name: 'Hall of Fame',
    about: "Galax's flagship line since 2011, with overbuilt power delivery for extreme overclocking.",
    fits: inVariant(/\bHOF\b|hall of fame/i),
  },
  {
    id: 'lightning',
    name: 'Lightning',
    about: "MSI's top-of-the-line cards since 2009, a long-running legacy “Built to be perfect”.",
    fits: inVariant(/\blightning\b/i),
  },
  {
    id: 'twin-frozr',
    name: 'Twin Frozr',
    about: "MSI's signature cooler since 2009, and the face of its gaming cards.",
    fits: inVariant(/\btwin frozr\b/i),
  },
  {
    id: 'complete-in-box',
    name: 'Complete in Box',
    about: 'The way collectors hope to find them, with the box and accessories most owners threw away.',
    fits: ({ data }) => /^complete in box$/i.test(data.box ?? ''),
  },
  {
    id: 'reference-designs',
    name: 'Reference Designs',
    about: 'Built just as NVIDIA or AMD designed them, often the first look at a new generation.',
    fits: inVariant(/\bfounders? edition\b|\breference\b/i),
  },
  {
    id: 'low-profile',
    name: 'Low Profile',
    about: 'Half-height cards that revived slim office PCs, and suit ITX and small form factor builds.',
    fits: inVariant(/\blow[ -]profile\b/i),
  },
];

/** The last row: every card that is in no other row, so none is missing from the page. */
export const others = {
  id: 'others',
  name: 'Others',
  about: 'Cards outside these lineups, each with a story of its own.',
};

function inVariant(words: RegExp) {
  return ({ data }: Gpu) => words.test(data.variant ?? '');
}

/** The rows to show with their cards. A lineup needs two cards, but Others also shows a single one. */
export function getLineups(cards: Gpu[]) {
  const rows = lineups
    .map(({ fits, ...lineup }) => ({ ...lineup, cards: cards.filter(fits) }))
    .filter((row) => row.cards.length >= 2);
  const rest = cards.filter((card) => !rows.some((row) => row.cards.includes(card)));
  return rest.length > 0 ? [...rows, { ...others, cards: rest }] : rows;
}
