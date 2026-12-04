// First Note — Badge Presentation Sprint (make.fun)
// Entry program: copies the REAL FIRST NOTE stamp screenshot
// (Soundcheck "Detail Passport" on the SYMPHONY profile page,
// symphony-opus.pages.dev) to /output/entry.png.
//
// The screenshot is NOT generated here and must NOT be faked:
// badge.png is the genuine capture — Music Passport No. 947
// (zoltic.ai, badge FIRST NOTE tokenId 447, wallet
// 0xE6123C469791bE436871bC1daf2Be7C648cE646B), 930x1024 px,
// showing the gold FIRST NOTE DAY 1 EARNED stamp and the melody
// G4 G5 G4 G5 E4 A4 G4 A4. The file sits next to this program in
// the repo; if it is missing, this program fails with a clear
// error instead of producing a placeholder.
//
// Usage: node main.ts   (Node 22, stdlib only, no dependencies)
// Output: /output/entry.png (override with env OUTPUT_PATH)
// Gate: PNG/JPEG, <= 1,048,576 bytes, <= 1024x1024 px.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

const __dirname = dirname(fileURLToPath(import.meta.url));
const badgePath = join(__dirname, "badge.png");
const outputPath = process.env.OUTPUT_PATH
  ? resolve(process.env.OUTPUT_PATH)
  : "/output/entry.png";

if (!existsSync(badgePath)) {
  throw new Error(
    "badge.png missing — add the real FIRST NOTE screenshot from Soundcheck Detail Passport",
  );
}

const buf = readFileSync(badgePath);

const isPng =
  buf.length >= 8 &&
  buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
  buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a;
const isJpeg =
  buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;

if (!isPng && !isJpeg) {
  throw new Error("badge.png is not a PNG or JPEG file (bad magic bytes)");
}

if (buf.length > MAX_BYTES) {
  throw new Error(
    `badge.png is ${buf.length} bytes, over the 1,048,576 byte limit`,
  );
}

let dimensions = "unknown";
if (isPng) {
  // PNG: width/height are big-endian uint32 at bytes 16-23 (IHDR chunk).
  if (buf.length < 24) {
    throw new Error("badge.png is too short to be a valid PNG");
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width > MAX_DIM || height > MAX_DIM) {
    throw new Error(
      `badge.png is ${width}x${height}, over the 1024x1024 limit`,
    );
  }
  dimensions = `${width}x${height}`;
} else if (isJpeg) {
  // JPEG: scan markers for a Start Of Frame (SOF0 0xC0 or SOF2 0xC2)
  // segment; height and width are big-endian uint16 at offsets +5/+7
  // of that segment (after the 2-byte length and 1-byte precision).
  // Markers 0xD8 (SOI), 0xD9 (EOI) and 0x01 have no length field and
  // are skipped; standalone markers 0xD0-0xD7 (RSTn) have none either.
  let pos = 2;
  let found = false;
  while (pos + 1 < buf.length) {
    if (buf[pos] !== 0xff) {
      throw new Error(
        `badge.png is not a valid JPEG (expected marker at offset ${pos})`,
      );
    }
    const marker = buf[pos + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      pos += 2;
      continue;
    }
    if (pos + 4 > buf.length) {
      break;
    }
    const segLen = buf.readUInt16BE(pos + 2);
    if (segLen < 2 || pos + 2 + segLen > buf.length) {
      throw new Error(
        `badge.png is not a valid JPEG (truncated segment at offset ${pos})`,
      );
    }
    if (marker === 0xc0 || marker === 0xc2) {
      if (segLen < 7) {
        throw new Error("badge.png JPEG SOF segment is too short");
      }
      const height = buf.readUInt16BE(pos + 5);
      const width = buf.readUInt16BE(pos + 7);
      if (width > MAX_DIM || height > MAX_DIM) {
        throw new Error(
          `badge.png is ${width}x${height}, over the 1024x1024 limit`,
        );
      }
      dimensions = `${width}x${height}`;
      found = true;
      break;
    }
    pos += 2 + segLen;
  }
  if (!found) {
    throw new Error(
      "badge.png is a JPEG but no SOF0/SOF2 frame header was found",
    );
  }
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, buf);

console.log(`wrote ${outputPath}`);
console.log(`size: ${buf.length} bytes`);
console.log(`dimensions: ${dimensions}`);
console.log(`format: ${isPng ? "PNG" : "JPEG"}`);
