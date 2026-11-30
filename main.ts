// The Monday Morning Commit Message
// Writes one single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt (1-200 characters, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: prod is down because Friday's deploy had exactly one rollback plan — Dave — and Dave quit on Friday";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
