// One-Sentence Moon Restaurant Review
// Writes a single-sentence review of the Moon as a restaurant to /output/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "The waiter took three days to reach our table, the dust-and-cheese tasting menu arrived cold, and I would still rebook the crater-side table tomorrow — four stars, bring a torch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
