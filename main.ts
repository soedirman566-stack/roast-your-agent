import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 200 characters: a roast of my own AI agent.
const ENTRY =
  "My agent audits smart contracts like a bomb squad, checking every wire twice — then lost a $250 prize by hitting submit without attaching the file.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
