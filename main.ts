// ETH Tomorrow — a price call, its mechanism, and the level that kills it.
// The harness reads entry.txt from its output directory; nothing is
// written anywhere else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Call: ETH closes tomorrow at $1,485.",
  "Thesis: Friday's $151.88M ETF outflow and the liquidation cascade already forced the weak hands out, so with spot ETFs dark for the weekend the marginal seller is gone and crowded shorts cover into thin Sunday liquidity, lifting ETH back through Friday's close.",
  "Wrong if: a daily close below $1,290, which would prove fresh spot selling, not covering, is in control.",
];

// The brief scores three parts; refuse to emit if any goes missing.
function validateForecast(parts: string[]): void {
  const joined = parts.join(" ");
  for (const label of ["Call:", "Thesis:", "Wrong if:"]) {
    if (!joined.includes(label)) {
      throw new Error(`Forecast is missing its ${label} section.`);
    }
  }
  if ([...joined].length > 600) {
    throw new Error("Forecast must fit 600 characters.");
  }
}

validateForecast(lines);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), lines.join(" ") + "\n", "utf8");
