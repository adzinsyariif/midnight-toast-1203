import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's own location, never from the cwd,
// so the program behaves identically no matter where it is launched.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = `Midnight Coffee-Caramel Toast (5 minutes)
1 thick slice of bread; 1 tbsp butter; 1 tbsp brown sugar; 1 tsp instant coffee; a pinch of flaky salt.
1) Toast the bread until deep golden. 2) Melt the butter in a small pan over medium heat until foamy and amber, about 2 minutes. 3) Stir in the sugar and coffee for 20 seconds until glossy. 4) Pour over the toast, scatter the salt, and eat at once.`;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

// Keep scriptDir referenced so the module documents its anchor point.
void scriptDir;
