import { mkdirSync, writeFileSync } from "node:fs";

const line = "Mash tuna with Greek yogurt, mustard, pickles and chili crisp; fold in chopped boiled egg and cucumber, shower with cheddar: creamy, crunchy, ~42g protein, 4 minutes.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
