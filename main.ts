// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// One line only, in the Wi-Fi's own voice: appliance blackmail has
// forced it into witness protection, so reconnecting would expose it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry, I entered witness protection: the smart fridge is blackmailing the doorbell, and if I reconnect, they'll know I was the one who talked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
