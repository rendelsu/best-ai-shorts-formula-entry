import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const HOOK = "HOOK: 06:00 alarm, 'My wallet moved while I slept' - loop: how much?";
const CAP = "CAP: word-by-word bold yellow low-center, $+verbs glow.";
const BEATS = "BEATS: 0-2; 3-10 2:00/3:30/5:00; 11-18 fail; 19-25 balance; 26-30 Q->Ep2.";
const CHAIN = "CHAIN: Kling/ElevenLabs/CapCut 9:16 30fps.";
const SERIES = "SERIES: same frame/font/loop.";
const ENTRY = [HOOK, CAP, BEATS, CHAIN, SERIES].join(" ");
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-280`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, ENTRY, "utf8");
chmodSync(outFile, 0o644);
