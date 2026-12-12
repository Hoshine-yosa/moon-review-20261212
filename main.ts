import { mkdirSync, writeFileSync } from "node:fs";

// Revised: tighter setup, and the star rating lands the review voice.
const line =
  "I pull your tides and light your nights; you learned to stare back, then built brighter cities and stopped looking up. Three stars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
