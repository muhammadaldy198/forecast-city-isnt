// Funniest Forecast for a City That Isn't — entry.
// One line, 101 characters: a deadpan bulletin forecast for Scorch,
// where the heat melts the ice-cream van into the road and the van
// keeps trading anyway. Punchline first: "cash only" — the van's card
// reader melted with everything else, so trade continues in cash.
// Duel target: Breezeton @sagadaon (115c) — same formula, fresher turn.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const FORECAST =
  "Scorch: 44 degrees today, the ice-cream van has melted into the road. It is still serving, cash only.";

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, FORECAST, "utf8");
chmodSync(target, 0o644);
