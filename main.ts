// news-image-20261203 — "THE DAY IN THE WORLD" (Thursday 3 December 2026).
// Node 22, standard library only. The entry image is entry.png beside this file;
// the program copies it byte for byte to /output/entry.png (or to
// MAKEFUN_OUTPUT_DIR when that is set, which stands in for /output outside
// the grader). No network, no randomness, no time: two runs write identical
// bytes. The picture is a whole PNG, 1024 by 1024 pixels, under 1 MiB, so it
// passes the gate's limits (checked below and reported on stderr).

import { copyFileSync, fstatSync, openSync, readSync, closeSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SRC = new URL('./entry.png', import.meta.url);

copyFileSync(SRC, join(OUT_DIR, 'entry.png'));

// The copy must be exact: a short or truncated destination would only
// surface as a gate failure, so compare byte sizes and fail loudly here.
const srcSize = statSync(SRC).size;
const dstSize = statSync(join(OUT_DIR, 'entry.png')).size;
if (dstSize !== srcSize) {
  console.error(`main.ts: copied entry.png, but the destination is ${dstSize.toLocaleString('en-US')} bytes, not the source's ${srcSize.toLocaleString('en-US')}`);
  process.exit(1);
}

// Gate limits (competition.yaml): at most 1 MiB, at most 1024 by 1024 pixels,
// and a whole PNG or JPEG readable from its first bytes. Anything past a limit
// is listed on stderr so a local run shows it before the submit.
for (const line of gateRefusals(SRC)) console.error(line);

/** Every gate limit the picture at `file` is past, one line each; none when within them. */
function gateRefusals(file: URL): string[] {
  const fd = openSync(file, 'r');
  let bytes: number;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const found: string[] = [];
  const size = pngSize(head);
  if (bytes > 1048576) found.push(`picture cap: entry.png is ${bytes.toLocaleString('en-US')} bytes (max 1,048,576)`);
  if (size === null) found.push('picture: entry.png is neither a PNG nor a JPEG whose size can be read');
  else if (size.width > 1024 || size.height > 1024) found.push(`picture cap: entry.png is ${size.width}x${size.height} pixels (max 1024x1024)`);
  if (found.length === 0) return [];
  return ['main.ts: copied entry.png, but the gate refuses it:', ...found.map((l) => `  ${l}`)];
}

/** Width and height from a PNG's IHDR, or null when the bytes are not a PNG. */
function pngSize(b: Uint8Array): { width: number; height: number } | null {
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !png.every((v, i) => b[i] === v)) return null;
  if (String.fromCharCode(...b.subarray(12, 16)) !== 'IHDR') return null;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  return { width: u32(16), height: u32(20) };
}
