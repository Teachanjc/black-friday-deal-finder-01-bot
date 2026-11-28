# Bargain Beacon

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Teachanjc/black-friday-deal-finder-01-bot/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Teachanjc/black-friday-deal-finder-01-bot/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon is a static Black Friday and Cyber Monday deal finder: 28 real deals from Amazon, Best Buy, Walmart, Target, Costco and Disney+, each with its product, store, store link, sale price, usual price, discount, the time its price was checked, the source that showed the price, and an honest verdict — New low, Strong deal or Routine sale — with the evidence behind it.

Search by name, filter by category, store and minimum discount, show new lows only, and sort by biggest percentage off, biggest dollar saving or lowest price. The same product sold at two stores is compared on its detail page, so the cheaper store wins at a glance.

## How the deals were checked

Every price was read from a named source on 27 Nov 2026 (Black Friday): Best Buy's Black Friday release of 17 Nov, 9to5Toys' Black Friday live blog, Target's Black Friday sale prices, Benzinga's Black Friday roundup, Nintendo.com, Costco.com and Yahoo Shopping's Black Friday coverage. The source is shown on every deal, and the check time is shown on every card. Prices move fast in Black Friday week, so the site tells shoppers to confirm the price at the store before buying.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

No build step, no network request: every file the site loads lives under `app/`, and the deals are data in `app/data.js`.

## Hand in

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entered on [make.fun](https://make.fun/bounty/black-friday-deal-finder-01)
