import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Reviews of Planet Earth — the entry line.
// A hotel-review voice ("guest", "management"), the most specific
// complaint every reader has personally met (mosquitoes), and a turn
// at the end: the previous tenants had the right idea.
const LINE =
  "One star. Decades as a guest here and management still hasn't fixed the mosquitoes — the dinosaurs had the right idea.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
