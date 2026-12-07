// Converts your PNG/JPG images (src/assets and public) to compressed WebP.
//
// Setup (once):   npm i -D sharp
// Run:            node optimize-images.mjs        (from the project root, next to package.json)
//
// - Originals are NOT deleted. Each image gets a .webp copy next to it.
// - The big full-screen images (hero photo and splash background) also get
//   -1280 / -1920 / -2560 versions so phones download the small one.
// - Run it again any time you add new images.

import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const FOLDERS = ["src/assets", "public"];
const MAX_WIDTH = 2000; // widest image on the page is 1180px, so 2000 covers retina
const FOLDER_MAX_WIDTH = { carousel: 1200 }; // the carousel pictures are small on screen
const QUALITY = 80;

// Full-screen images that get several sizes (matched by file name, no extension)
const RESPONSIVE = {
  herosectionimage: [1280, 1920, 2560],
  splashpagebg: [1280, 1920, 2560],
};

async function* walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return; // folder doesn't exist, skip it
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
let before = 0;
let after = 0;

async function convert(file, outFile, width) {
  await sharp(file)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY, alphaQuality: 100 })
    .toFile(outFile);
  return (await stat(outFile)).size;
}

for (const folder of FOLDERS) {
  for await (const file of walk(folder)) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;

    const { size } = await stat(file);
    const base = path.basename(file).replace(/\.(png|jpe?g)$/i, "");
    const folderMax = path
      .dirname(file)
      .split(path.sep)
      .map((p) => FOLDER_MAX_WIDTH[p])
      .find(Boolean);
    const maxWidth = folderMax ?? MAX_WIDTH;
    const outBase = file.replace(/\.(png|jpe?g)$/i, "");

    const sizes = RESPONSIVE[base.toLowerCase()];
    let newSize = 0;
    if (sizes) {
      for (const w of sizes) newSize += await convert(file, `${outBase}-${w}.webp`, w);
    } else {
      newSize = await convert(file, `${outBase}.webp`, maxWidth);
    }

    before += size;
    after += newSize;
    console.log(`${file}: ${kb(size)} -> ${kb(newSize)}${sizes ? ` (${sizes.length} sizes)` : ""}`);
  }
}

console.log(`\nTotal: ${kb(before)} -> ${kb(after)}`);
