// The fields every game and GPU file must have. A missing or misspelled field stops the build.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** The sections of the games page, in the order they appear. */
export const gameSections = ['Uplive', 'Personal'] as const;

/** How hard a graphics card is to find, rarest first. */
export const rarities = ['Exceptionally Rare', 'Very Rare', 'Rare', 'Uncommon', 'Common'] as const;

const games = defineCollection({
  loader: glob({ base: './src/content/games', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      summary: z.string(),
      year: z.number().int(),
      engine: z.string(),
      role: z.string(),
      /** A number, or text such as "About 15". */
      teamSize: z.union([z.number().int().positive(), z.string()]),
      platforms: z.string(),
      /** The game jam or the employer it was made for. */
      madeFor: z.string().optional(),
      section: z.enum(gameSections),
      cover: image(),
      /** Which part of the cover the home page keeps when it cuts it off: 0 is the top, 100 the bottom. */
      coverFocus: z.number().min(0).max(100).optional(),
      screenshots: z.array(z.strictObject({ image: image(), alt: z.string() })).min(1),
      /** A YouTube link plays on the page. Any other link opens in its own page. */
      trailer: z.url().optional(),
      playUrl: z.union([z.url(), z.array(z.url()).min(1)]).optional(),
      /** The game's submission page on the jam's site. */
      jamUrl: z.url().optional(),
      codeUrl: z.url().optional(),
      /** Position among the featured games, which come first. */
      featured: z.number().int().positive().optional(),
    }),
});

/** Written by scripts/sync-gpus.mjs from the spreadsheet and photo folder. Never edited by hand. */
const gpus = defineCollection({
  loader: glob({ base: './src/generated/gpus', pattern: '*.json' }),
  schema: ({ image }) =>
    z.strictObject({
      cardId: z.string(),
      brand: z.string(),
      model: z.string(),
      variant: z.string().optional(),
      chipMaker: z.string(),
      vram: z.string(),
      memoryBus: z.string().optional(),
      ports: z.string().optional(),
      box: z.string().optional(),
      photos: z.array(image()).min(1),
    }),
});

/** The text of a card. The file name is its Card ID in lowercase, with a hyphen for other signs. */
const gpuStories = defineCollection({
  loader: glob({ base: './src/content/gpus', pattern: '*.md' }),
  schema: z.strictObject({
    /** The full product name, such as GeForce GTX 1080. */
    name: z.string(),
    /** Only when the spreadsheet's wording does not suit the website. */
    variant: z.string().optional(),
    releaseYear: z.number().int(),
    summary: z.string(),
    /** The text under Rarity starts with the same level in bold. */
    rarity: z.enum(rarities),
    /** Puts the card in the Legends row, for cards with a significant place in history. */
    legend: z.boolean().default(false),
    /** Puts the card in the Dual-GPU row, for cards with two graphics chips on one board. */
    dualGpu: z.boolean().default(false),
    /** The model's page in the TechPowerUp GPU database. */
    specsUrl: z.url(),
  }),
});

export const collections = { games, gpus, gpuStories };
