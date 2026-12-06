import { mkdirSync as hotMk, writeFileSync as hotWr } from "node:fs";
import { join as hotJoin } from "node:path";
const hotLine = "AI coding agents don't write bad code; they write code nobody reads, and code nobody reads is worse than bad code.";
const hotOut = process.env.MAKEFUN_OUTPUT_DIR || "/output";
hotMk(hotOut, { recursive: true });
hotWr(hotJoin(hotOut, "entry.txt"), hotLine + "\n", "utf8");
