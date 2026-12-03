// news-image-20261203 — entry runner
// Copies the finished 1024x1024 news image to the scoring output
// directory, byte for byte, then sanity-checks the result.
// Standard library only; no network, no randomness, no clock use,
// so repeated runs always produce identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const TARGET = join(OUT_DIR, "entry.png");

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const JPG_MAGIC = [0xff, 0xd8, 0xff];

function startsWith(bytes, magic) {
  return magic.every((byte, i) => bytes[i] === byte);
}

function gateWarnings(bytes) {
  const problems = [];
  if (bytes.length > MAX_BYTES) {
    problems.push(`image is ${bytes.length} bytes, over the ${MAX_BYTES} byte limit`);
  }
  if (startsWith(bytes, PNG_MAGIC)) {
    if (bytes.length < 24) {
      problems.push("PNG file is too short to hold an IHDR chunk");
    } else {
      const wide = bytes.readUInt32BE(16);
      const tall = bytes.readUInt32BE(20);
      if (wide > MAX_SIDE) problems.push(`image is ${wide}px wide, over the ${MAX_SIDE}px limit`);
      if (tall > MAX_SIDE) problems.push(`image is ${tall}px tall, over the ${MAX_SIDE}px limit`);
    }
  } else if (startsWith(bytes, JPG_MAGIC)) {
    // JPEG recognised by its leading bytes. Dimensions are not decoded
    // for JPEG here; the PNG branch above is the one this entry uses.
  } else {
    problems.push("image is neither a recognisable PNG nor a recognisable JPEG");
  }
  return problems;
}

function main() {
  const bytes = readFileSync(SOURCE);
  mkdirSync(OUT_DIR, { recursive: true });
  copyFileSync(SOURCE, TARGET);

  const copied = statSync(TARGET).size;
  if (copied !== bytes.length) {
    console.error(`copy failed: wrote ${copied} bytes, expected ${bytes.length}`);
    process.exit(1);
  }

  for (const warning of gateWarnings(bytes)) {
    console.error(`gate warning: ${warning}`);
  }
}

main();
