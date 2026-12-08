// The Daily Solana Research Formula — writes the formula text to entry.txt.
// Deterministic: no clock, network, or random input; same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES: string[] = [
  "DAILY SOLANA RESEARCH LOOP, 06:00 UTC cron:",
  "1) PULL CoinGecko + Birdeye price/volume, Helius whale transfers,",
  "Santiment + LunarCrush sentiment, Dune DEX volume/TVL.",
  "2) SCORE 0-3 per signal: 24h move +-5%, volume z-score >2, whale tx >$500k,",
];
LINES.push(
  "mint spike; act only if total >=6.",
  "3) FILTER: GPT-4o-mini summarises scored items; dedupe by mint, 6h cooldown per token.",
  "4) ALERT: Telegram brief; PagerDuty only if SOL -10% in 1h or exploit flagged.",
  "5) LOG runs to Postgres; missing feed -> 3 retries with backoff, then Slack #ops,",
  "skip source, never halt. Same loop on a quiet Sunday or a violent Monday.",
);

const ENTRY: string = LINES.join(" ");

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
