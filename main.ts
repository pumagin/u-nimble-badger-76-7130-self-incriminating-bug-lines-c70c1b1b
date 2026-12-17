import { mkdirSync, writeFileSync } from "node:fs";

// One subject line, written exactly as the reporter would file it:
// the complaint first, the confession hiding in plain sight.
const entry =
  "[BUG] Photos app crops my sister out of every Sunday dinner photo since I taught it 'hide this person' using her face";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${[...entry].length}`);
