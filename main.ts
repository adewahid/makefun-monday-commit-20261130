// The Monday Morning Commit Message
// Writes one single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt (1-200 characters, UTF-8).
// Why this line won the pick:
// - It reads as a genuine commit message: a "fix:" prefix, a concrete
//   failure, and a cause, not a setup-and-punchline joke wearing a
//   commit costume.
// - The reversal lands in the second half: the rollback plan was never a
//   runbook or a script, it was one person, and that person is already gone.
// - It is pure Monday panic: the deploy was Friday, the damage was
//   discovered after the weekend, and there is nobody left to page.
// - The joke arrives fast — the reader gets it in one breath — and it is
//   fresh because the single point of failure is a human, not a server.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: prod is down because Friday's deploy had exactly one rollback plan — Dave — and Dave quit on Friday";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
