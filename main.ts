import { mkdirSync, writeFileSync } from "node:fs";

// Refined call: name the cap, the target, the window, and why the wick fails.
const line =
  "BTC's bounce dies under $46,000 and it retests $42,000 within 72 hours: trapped longs are overhead supply, and the capitulation wick drew no confirming bid.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
