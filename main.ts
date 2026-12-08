import fs from "fs";
import path from "path";

process.umask(0o022);

const hook = "0-2 06:00 alarm,+$41:'AI farmed asleep—how?'";
const caption = " Anton bottom,wordwise,yellow$=proof,verb=act.";
const beats =
  "2-9 02:00 claims faucet;9-16 03:30 swap>stable;16-21 05:00 stakes;21-25 rehook fail-$3;25-30 $38 left:'Riskier next?'";
const chain = " Kling9:16/30,ElevenLabs calm1.05,CapCut2w,cut@beat;";
const series = "same locks repeat.";
const formula = hook + caption + beats + chain + series;

if (formula.length < 1 || formula.length > 280) {
  throw new Error("entry.txt must be 1 to 280 characters");
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, formula, "utf8");
fs.chmodSync(outFile, 0o644);
