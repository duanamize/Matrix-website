// Generates optimised logo, favicon and app-icon files from brand-source/.
// Run with `npm run assets` whenever the source logo changes. Outputs are committed.
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const SRC = "brand-source";
const transparent = `${SRC}/Matrix_Techno_Consulting_logo_transparent_4096.png`;
const white = `${SRC}/Matrix_Techno_Consulting_logo_white_4096.png`;
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

// The emblem (globe and towers) sits above the wordmark; this band excludes the text.
const EMBLEM_BAND = { left: 0, top: 0, width: 4096, height: 2790 };

async function emblem(source, size, { background, padding = 0.08 }) {
  const band = await sharp(source).extract(EMBLEM_BAND).toBuffer();
  const cropped = await sharp(band).trim().toBuffer();
  const inner = Math.round(size * (1 - padding * 2));
  return sharp(cropped)
    .resize(inner, inner, { fit: "contain", background })
    .extend({
      top: Math.floor((size - inner) / 2),
      bottom: Math.ceil((size - inner) / 2),
      left: Math.floor((size - inner) / 2),
      right: Math.ceil((size - inner) / 2),
      background,
    })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

// Minimal ICO container holding one PNG image.
function ico(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  return Buffer.concat([header, png]);
}

await mkdir("public/brand", { recursive: true });

await copyFile(`${SRC}/Matrix_Techno_Consulting_logo.svg`, "public/brand/logo.svg");
await writeFile(
  "public/brand/logo-white-600.png",
  await sharp(white).trim().resize({ height: 600 }).png({ compressionLevel: 9 }).toBuffer(),
);
await writeFile(
  "src/app/favicon.ico",
  ico(await emblem(transparent, 48, { background: CLEAR, padding: 0 }), 48),
);
await writeFile(
  "src/app/icon.png",
  await emblem(transparent, 192, { background: CLEAR, padding: 0.02 }),
);
await writeFile(
  "src/app/apple-icon.png",
  await emblem(white, 180, { background: WHITE, padding: 0.1 }),
);
await writeFile(
  "public/brand/icon-192.png",
  await emblem(white, 192, { background: WHITE, padding: 0.14 }),
);
await writeFile(
  "public/brand/icon-512.png",
  await emblem(white, 512, { background: WHITE, padding: 0.14 }),
);

console.log("Brand assets generated.");
