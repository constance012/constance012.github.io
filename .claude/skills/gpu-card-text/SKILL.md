---
name: gpu-card-text
description: Write or update the text of a graphics card on this website - its history, collector appeal and rarity rating. Use when the user asks for the text, story, description, history or rarity of one or more cards, says new cards were added to the collection, asks which cards still lack a text, or reports that a card's condition or box changed.
---

# Text for a graphics card

The hourly sync brings a card's details and photos from Google. The text is written here, one file per card in
`src/content/gpus/`. Until it exists, the card's page says its story is still being written.

## 1. Find the cards

- Use the cards the user names. If they name none, compare the Card IDs in the website spreadsheet with the files in
  `src/content/gpus/` and list the cards without a text.
- The website spreadsheet is called `Website GPUs (automatic, do not edit)`. Read it with the Google Sheets connector;
  find it by name with the Google Drive connector. It holds everything needed. Leave the main spreadsheet alone,
  because it also holds prices.
- A card that is not there yet has `Photo?` unticked, `LISTED?` ticked, or was ticked less than 15 minutes ago. Tell
  the user. The text can still be written if they give the details.
- If the connectors are missing, ask the user for the card's row and photos.

## 2. Collect the facts

1. **The row:** model, variant, overall condition, cooler condition, ports condition and box condition.
2. **The photos:** the folder named after the Card ID in `Photos to Check` for new photos, or in
   `Live GPU Photos`. Look at the cooler (number of fans, size, colours, artwork), the board size, and what came with
   the card. New photos also need the `photo-serial-blur` skill, because they only go live after that check.
3. **Research:** launch date, launch price, chip generation, what was new about it, and how this version and its cooler
   differ from the usual ones. Prefer the maker's press release and reviews from the time. Confirm that a source
   describes this exact version, not another one with a similar name.
4. **The user's own story**, if they gave one, such as where they found it. Never invent one.

Leave out what no source confirms. Sales numbers are rarely public, so never state one without a source.

## 3. Write the file

The file name is the Card ID in lowercase, with every run of other signs turned into one hyphen:
`MSI-750Ti-LowProfile-2` becomes `msi-750ti-lowprofile-2.md`. A wrong name gives no error; the text just never shows.

```markdown
---
name: Radeon HD 5670
releaseYear: 2010
summary: The first DirectX 11 card for less than $100.
rarity: Rare
specsUrl: https://www.techpowerup.com/gpu-specs/radeon-hd-5670.c248
---

## History

## For collectors

## Rarity

**Rare.** ...
```

- `name`: the full product name without the brand, such as `GeForce GTX 750 Ti`.
- `releaseYear`: the year this model came out.
- `summary`: one short sentence, also shown on the collection page. Say what the card means in GPU history, such as a
  first, the start or end of a generation, or a lasting legacy: `The world's first DirectX 11 GPU, and the last great
  legacy of ATI.` Mention a quirk of this version, such as its cooler or a button, only when the model has no
  significant place in history.
- `rarity`: one of the levels in step 4, spelled the same. The GPU page filters and sorts by it.
- `specsUrl`: the model's page in the TechPowerUp GPU database, not the page of one brand's version. Find it with a web
  search. TechPowerUp refuses automated visits, so do not open it. If the search does not show the exact page, ask the
  user to check the link.
- `legend`: optional. `legend: true` puts the card in the Legends row. Only the user decides this. Suggest it for a card
  that changed GPU history.
- `dualGpu`: `dualGpu: true` on every card with two graphics chips, which puts it in the Dual-GPU row. Its memory bus in
  the spreadsheet ends in `x2`, such as `256 x2`. Leave it out for all other cards.
- `variant`: optional, only when the spreadsheet's wording does not suit the website.
- Any other field stops the build.

**History** (2 to 4 sentences): when it launched, at what price, and what it changed or was known for.

**For collectors** (2 or 3 sentences): why someone would want it, such as its looks, its place in a generation, or an
unusual idea behind it. Looks and history matter more here than speed.

**Rarity** (3 to 5 sentences): starts with the level in bold, then the reasons. The build stops when it differs from
`rarity`.

Style: plain, short sentences for readers who may not know graphics cards. Explain a technical term or leave it out. No
marketing words. Read two existing files first and match them, without reusing their sentences.

## 4. Rate the rarity

| Rating | Meaning |
|--------|---------|
| Exceptionally Rare | A limited edition or an unreleased concept |
| Very Rare | A small group of buyers, and something hardly any other card has |
| Rare | Few were sold, few are left in this state, or the version is hard to find |
| Uncommon | The model is easy to find, but this version or its cooler less so |
| Common | Sold in large numbers and easy to find in this version |

Use only these levels, with nothing added. When something raises the rarity clearly, such as a complete box, move the card
up one full level. A common budget model stays Uncommon when only its form is unusual, such as the low-profile GT 430.

Weigh all of these:

- **Version and cooler.** This matters most. A GT 430 is common, but a low-profile one with two fans is not.
- **Number sold:** price, time on sale, and who bought it.
- **Overall condition.** It can only raise the rarity. `Fully Functional` counts in the card's favour, because an old
  card that still works is harder to find, above all if the model ran hot. With any other value, leave the condition out
  of the paragraph and rate the card as if it were not known. A fault never lowers the rating.
- **Box.** `Complete in box` raises the rarity, most of all for cheap cards, whose boxes were usually thrown away. It
  can lift a card one level: the complete HD 5770 is Rare instead of Uncommon. Always mention the box, also when it is missing.

Keep it true:

- "Fully working" only when the overall condition is `Fully Functional` and the cooler and ports have no fault. If it is
  `Fully Functional` with a dead port or a stopped fan, write "still runs".
- If the overall condition is anything else, never suggest that the card works.
- The page does not show the overall, cooler or port condition, so do not list faults in the text either. Tell the user
  about them in your reply.
- Never mention what the user paid, or what the card is worth.

The rating is a judgement, so compare it with the cards already rated and keep the scale even.

## 5. Check and deliver

1. Check each file name against its Card ID, then run `npm run build`. It stops on a missing or misspelled field.
   Without the Google key, a new card has no page on this computer, so say that its page was not seen.
2. Follow the user's git skills: a branch from `develop`, a commit such as
   `feat(gpus): add the text for the MSI GTX 970`, and a pull request. Never commit photos or the service account's
   email address, which may be filled in locally in `scripts/website-sheet.gs`.
3. Reply with the full text of each card, the reason for its rating, links to the sources, and anything uncertain. Ask
   before merging, because merging publishes it.

## When a card changes

The page's details update by themselves, but the text does not. If the condition or box changed, update the Rarity
paragraph and look at the level again, also in `rarity`. If a card left the website, keep its file, so the text is there if it returns.
