// News image for Saturday 28 November 2026.
// This program ships the finished picture beside it: it reads
// entry.png from its own folder and writes the same bytes to
// the output folder, so both runs produce identical output.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const picture = readFileSync(source);

// Check the picture before copying it: it must be a real PNG,
// no bigger than 1 MiB, and no larger than 1024 by 1024 pixels.
// The PNG signature is 8 fixed bytes; width and height sit in
// the IHDR chunk at offsets 16 and 20, big-endian.
const pngMark = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMark.every((byte, i) => picture[i] === byte);
if (!isPng) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (picture.length > 1048576) {
  console.error(`entry.png is ${picture.length} bytes, over the 1 MiB cap`);
  process.exit(1);
}
if (width > 1024 || height > 1024 || width < 1 || height < 1) {
  console.error(`entry.png is ${width}x${height}, outside the 1x1 to 1024x1024 range`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, picture);
console.log(`wrote ${target} (${picture.length} bytes, ${width}x${height})`);
