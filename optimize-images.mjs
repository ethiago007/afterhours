// Converts your PNG/JPG images (src/assets and public) to compressed WebP.
//
// Setup (once):   npm i -D sharp
// Run:            node optimize-images.mjs        (from the project root, next to package.json)
//
// - Each image gets a WebP copy alongside its original.
// - Full-screen photos get landscape sizes and crops for portrait phones.
// - Selected images get smaller copies for use in responsive srcsets.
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
const PORTRAIT_WIDTHS = [480, 800];
const PORTRAIT_POSITIONS = { herosectionimage: 0.5, splashpagebg: 0.3 };
const SMALLER_WIDTHS = {
  "public/Rhythm..png": 640,
  "public/carousel/1.png": 768,
  "public/carousel/2.png": 768,
  "public/carousel/3.png": 768,
  "public/carousel/4.png": 768,
  "src/assets/hero3bg.png": 960,
  "src/assets/feel.png": 800,
  "src/assets/unfiltered.png": 800,
  "src/assets/find.png": 800,
  "src/assets/teeth.png": 800,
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

async function convert(file, outFile, width, { crop, quality = QUALITY } = {}) {
  const image = sharp(file);
  if (crop) image.extract(crop);

  await image
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 100 })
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

    const name = base.toLowerCase();
    const sizes = RESPONSIVE[name];
    const smallerWidth = SMALLER_WIDTHS[file.replaceAll(path.sep, "/")];
    let newSize = 0;
    let variantCount = 1;
    if (sizes) {
      for (const w of sizes) newSize += await convert(file, `${outBase}-${w}.webp`, w);

      const { width, height } = await sharp(file).metadata();
      const cropWidth = Math.min(width, Math.round(height * 2 / 3));
      const cropHeight = Math.min(height, Math.round(width * 3 / 2));
      const crop = {
        left: Math.round((width - cropWidth) * PORTRAIT_POSITIONS[name]),
        top: Math.round((height - cropHeight) / 2),
        width: cropWidth,
        height: cropHeight,
      };
      const quality = name === "splashpagebg" ? 76 : QUALITY;
      for (const w of PORTRAIT_WIDTHS) {
        newSize += await convert(file, `${outBase}-portrait-${w}.webp`, w, { crop, quality });
      }
      variantCount = sizes.length + PORTRAIT_WIDTHS.length;
    } else {
      newSize = await convert(file, `${outBase}.webp`, maxWidth);
      if (smallerWidth) {
        newSize += await convert(file, `${outBase}-${smallerWidth}.webp`, smallerWidth);
        variantCount += 1;
      }
    }

    before += size;
    after += newSize;
    console.log(`${file}: ${kb(size)} -> ${kb(newSize)}${variantCount > 1 ? ` (${variantCount} sizes)` : ""}`);
  }
}

console.log(`\nTotal: ${kb(before)} -> ${kb(after)}`);
