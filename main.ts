import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 2 a.m. you typed the final sentence of your report, clicked save, and the page replied: your session expired — log in again, your work was just a rumor.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
