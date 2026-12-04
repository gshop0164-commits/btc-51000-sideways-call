// Bitcoin Price Call: One Number, One Case — entry program (variant C).
// Writes one sideways/neutral BTC/USD forecast for 21:00 WIB, 5 Dec 2026
// to /output/entry.txt (at most 280 characters in total).
//
// The call: BTC coils sideways at $51,000. It just tested $50,000 after a
// -16% weekly slide, so panic selling looks exhausted — but with no catalyst
// in sight, buyers have no reason to push it back above $55,000 before the
// target hour. The $50k-$52k shelf is where the two forces cancel out.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC/USD $51,000 at 21:00 WIB, 5 Dec 2026. " +
  "After the $50k test and a -16% weekly slide, panic selling is exhausted " +
  "but buyers lack a catalyst to reclaim $55k, so price coils sideways on " +
  "the $50k–$52k shelf. Risk: a break below $48,900 reopens the slide.";

if ([...entry].length > 280) throw new Error("entry over 280 characters");
if ([...entry].length < 1) throw new Error("entry is empty");
if (entry.trim() !== entry) throw new Error("entry has surrounding whitespace");
// The judge's first criterion needs all three: a specific price, the
// target hour, and a reason. Fail loudly here instead of shipping an
// entry that loses to any forecast that has them.
if (!entry.includes("21:00 WIB")) throw new Error("entry must name the target hour");
if (!/\$\d[\d,]*/.test(entry)) throw new Error("entry must name a specific USD price");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log("chars:", [...entry].length);
