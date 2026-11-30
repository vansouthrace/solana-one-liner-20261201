// The Solana One-Liner Open — one line pitching Solana to a newcomer.
// Winner: your phone becomes a bank. Three concrete network traits in
// one plain sentence — never closes, never asks for paperwork, money
// anywhere in about a second. It beats the visible leaders on
// concreteness: the nurse-in-Manila line tells one story, this line
// gives the newcomer the whole pitch.
// Five candidates drafted and compared: the phone-as-bank line won over
// the text-message analogy, the Lagos birthday-money line, the Jakarta
// street-vendor line, and the one-tap line — most concrete, plainest
// reading for people outside crypto, and it names the network itself
// without ever pitching a coin, a price, or a return.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Solana turns your phone into a bank that never closes, never asks for paperwork, and sends money anywhere in about a second.";

// Gate: 1-200 characters, a single line, not just whitespace.
if (line.length < 1 || line.length > 200 || /\n/.test(line) || line.trim().length === 0) {
  throw new Error(`entry line must be a single line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
