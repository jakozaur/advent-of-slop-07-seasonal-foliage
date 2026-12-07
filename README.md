# Seasonal foliage — A Year Under the Chestnut

Day 7 of [Advent of AI Slop](https://advent-of-slop.quesma.com), "Seasonal foliage".

Page: https://jakozaur.github.io/advent-of-slop-07-seasonal-foliage/

A yearly timelapse of one horse chestnut — Polish *kasztanowiec pospolity*,
*Aesculus hippocastanum* — in Park Szczęśliwice (Park Szczęśliwicki), Ochota,
Warsaw. Play the year or drag the timeline through twelve monthly walks:

- **Winter:** bare branches, large sticky buds, snow, ice on the Glinianki
  Szczęśliwickie ponds, the Górka Szczęśliwicka hill behind.
- **Spring:** palmate leaves unfurl in April; the white flower "candles" bloom
  **only in May** (about 2–3 weeks), with bumblebees.
- **Summer:** dense shade, small **green spiky husks** (no ripe conkers), then
  from July the browning caused by the horse-chestnut leaf miner
  (*Cameraria ohridella*), now common across Warsaw.
- **Autumn:** husks split and shiny mahogany *kasztany* (conkers) fall from
  **late September through October** — click the tree in those months to shake
  some down and fill your basket. The chestnut itself turns dull yellow-brown;
  the fiery oranges nearby are the park's maples and oaks.
- Weather and daylight follow Warsaw's climate: about 1 °C in January and
  25 °C in July, 7.7 hours of daylight in December against 16.8 in June.

Horse chestnuts are **not edible** for people (toxic aescin) — they are for
collecting, crafts and pocket luck, not roasting. That is sweet chestnut,
a different tree.

## Sources

- Horse-chestnut phenology, leaf miner and conker timing:
  [Aesculus hippocastanum](https://en.wikipedia.org/wiki/Aesculus_hippocastanum),
  [Cameraria ohridella](https://en.wikipedia.org/wiki/Cameraria_ohridella),
  cross-checked for Warsaw's latitude (52°N): flowering in May, ripe conkers
  late September–October.
- Weather and daylight: [IMGW-PIB climate normals](https://klimat.imgw.pl/pl/climate-normals/)
  for Warszawa-Okęcie (1991–2020), rounded in the page.
- The park: [Park Szczęśliwicki, Ochota district](https://ochota.um.warszawa.pl/-/park-szczesliwicki)
  — Glinianki Szczęśliwickie ponds, Górka Szczęśliwicka, and its several
  hundred white horse chestnuts. No swimming in the ponds; the outdoor pools
  next door are the summer swimming spot.
- Everything is drawn in the browser with canvas — no photographs, no external
  images, data or sounds.

## How it was made

- Model: Muse Wonder 1.0, in T3 Code (Cursor harness).
- Sub-agents: three research agents in parallel — horse-chestnut phenology,
  Park Szczęśliwice and Warsaw weather, and the interaction design — whose
  findings were merged and corrected into one page (notably: no conkers before
  late September, no flowers outside May, no red autumn colour on the chestnut
  itself).
- Tokens: not measured in this session.
- Iteration 2: three held-out reviewers (accuracy, code, visual/UX) who had not built v1. Their fixes: flowers/ripe conkers gated to their true months, branch-tip buds, no ski-piste stripe, fewer controls (one speed button, no tick row), capped conkers, DPR-sharp canvas, and corrected duck/miner/bud claims.

```sh
pnpm install
pnpm dev      # http://localhost:5173/
pnpm build
```
