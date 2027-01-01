import { getCollection, getEntry } from 'astro:content';

export type Gpu = Awaited<ReturnType<typeof getGpus>>[number];

/** Every card with its text, newest first. A card without a text yet still has its details. */
export async function getGpus() {
  const cards = await Promise.all(
    (await getCollection('gpus')).map(async ({ id, data }) => {
      const story = await getEntry('gpuStories', id);
      if (story && !story.body?.includes(`**${story.data.rarity}.**`)) {
        throw new Error(`The rarity of ${id} is ${story.data.rarity}, but its text names another level.`);
      }
      const name = `${data.brand} ${story?.data.name ?? data.model}`;
      const variant = story?.data.variant ?? data.variant;
      return {
        id,
        data,
        story,
        name,
        variant,
        summary: story?.data.summary ?? [name, variant].filter(Boolean).join(' '),
        year: story?.data.releaseYear,
        rarity: story?.data.rarity,
        legend: story?.data.legend ?? false,
        dualGpu: story?.data.dualGpu ?? false,
        specsUrl: story?.data.specsUrl,
      };
    }),
  );
  return cards.sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.name.localeCompare(b.name));
}
