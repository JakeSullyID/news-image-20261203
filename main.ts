// news-image-20261203 v4 — entry runner.
//
// The finished 1024x1024 news page ships beside this file as entry.png.
// This program copies it, byte for byte, to the directory the grader
// reads (/output by default), after checking it is the picture the bounty
// asks for: a whole PNG, at most 1 MiB, at most 1024 by 1024 pixels.
//
// Node 22, standard library only. No network, no randomness, no clock:
// two runs always produce the same bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1_048_576;
const LIMIT_SIDE = 1024;

const sourcePng = fileURLToPath(new URL("entry.png", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

function die(msg: string): never {
  console.error(`news-image v4: ${msg}`);
  process.exit(1);
}

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

if (!existsSync(sourcePng)) {
  die(`entry.png is missing next to main.ts (looked at ${sourcePng})`);
}

const sourceStat = statSync(sourcePng);
if (sourceStat.size > LIMIT_BYTES) {
  die(`entry.png is ${sourceStat.size} bytes, over the ${LIMIT_BYTES} byte limit`);
}

const bytes = readFileSync(sourcePng);

// Every PNG starts with this eight-byte signature.
const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length < 33 || !magic.every((b, i) => bytes[i] === b)) {
  die("entry.png does not start with the PNG signature");
}

// The first chunk is IHDR; width and height sit at bytes 16-19 and 20-23
// as big-endian 32-bit numbers, read straight out of the header rather
// than trusting any other metadata.
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  die("entry.png has no IHDR chunk where a PNG keeps one");
}
const wide = bytes.readUInt32BE(16);
const tall = bytes.readUInt32BE(20);
if (wide > LIMIT_SIDE || tall > LIMIT_SIDE) {
  die(`entry.png is ${wide}x${tall}, over the ${LIMIT_SIDE}x${LIMIT_SIDE} limit`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePng, dest);

const written = statSync(dest);
if (written.size !== sourceStat.size) {
  die(`copy is ${written.size} bytes, source is ${sourceStat.size} bytes`);
}
if (sha256(dest) !== sha256(sourcePng)) {
  die("copy differs from entry.png byte for byte");
}

console.log(`wrote ${dest} (${written.size} bytes, ${wide}x${tall})`);
