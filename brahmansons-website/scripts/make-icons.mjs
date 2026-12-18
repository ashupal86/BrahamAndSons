/**
 * Generates favicon and app icons for Braham & Sons from the light skyline mark.
 * Idempotent: overwrites outputs in place and creates missing directories.
 *
 *   node scripts/make-icons.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE_PATH = path.join(ROOT, "public", "brand", "logo-mark-light.png");

// DESIGN.md palette: obsidian #18181A
const OBSIDIAN_RGB = { r: 0x18, g: 0x18, b: 0x1a };
const OBSIDIAN_RGBA = { ...OBSIDIAN_RGB, alpha: 1 };

const ICO_SIZES = [16, 32, 48];
const ADAPTIVE_MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">
  <style>.m{fill:#18181A}@media (prefers-color-scheme: dark){.m{fill:#F5F5F0}}</style>
  <path class="m" fill-rule="evenodd" d="M2 9h3v4H2zM6 3h4v10H6zM7 5v1h1V5zM7 7v1h1V7zM7 9v1h1V9zM11 6h3v7h-3zM1 13h14v1H1z"/>
</svg>
`;
const TINY_MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges">
  <rect width="16" height="16" fill="#18181A"/>
  <g fill="#F5F5F0">
    <rect x="2" y="9" width="3" height="4"/>
    <rect x="6" y="3" width="4" height="10"/>
    <rect x="11" y="6" width="3" height="7"/>
    <rect x="1" y="13" width="14" height="1"/>
  </g>
  <g fill="#18181A">
    <rect x="7" y="5" width="1" height="1"/><rect x="7" y="7" width="1" height="1"/><rect x="7" y="9" width="1" height="1"/>
  </g>
</svg>`;
const NORMAL_MARK_RATIO = 0.7;
const MASKABLE_MARK_RATIO = 0.56;

/**
 * Renders the trimmed skyline mark centred on an obsidian square tile.
 * Tiny sizes (16, 32, 48) composite at 2x, downscale with lanczos3, and boost
 * contrast so fine skyline strokes stay crisp without shifting #18181A.
 */
async function renderTile(trimmedMark, size, { markRatio = NORMAL_MARK_RATIO, tinyBoost = false, withAlpha = false } = {}) {
  const workSize = tinyBoost ? size * 2 : size;
  const markBox = Math.round(workSize * markRatio);

  const resizedMark = await sharp(trimmedMark)
    .resize(markBox, markBox, { fit: "inside", kernel: sharp.kernel.lanczos3 })
    .png()
    .toBuffer();

  const tileAtWorkSize = await sharp({
    create: {
      width: workSize,
      height: workSize,
      channels: 4,
      background: OBSIDIAN_RGBA,
    },
  })
    .composite([{ input: resizedMark, gravity: "centre" }])
    .flatten({ background: OBSIDIAN_RGB })
    .png({ compressionLevel: 9 })
    .toBuffer();

  if (!tinyBoost) {
    return tileAtWorkSize;
  }

  const downscaled = await sharp(tileAtWorkSize)
    .resize(size, size, { kernel: sharp.kernel.lanczos3 })
    .toColourspace("srgb")
    .png()
    .toBuffer();

  // Scale RGB by 1.35 while anchoring obsidian (24, 24, 26) -> (24, 24, 26).
  let pipeline = sharp(downscaled).linear([1.35, 1.35, 1.35], [-8.4, -8.4, -9.1]);
  if (withAlpha) {
    pipeline = pipeline.ensureAlpha();
  }
  return pipeline.png({ compressionLevel: 9 }).toBuffer();
}

/**
 * Packs PNG-encoded square icons into a multi-size ICO container
 * (ICONDIR + ICONDIRENTRY[] + PNG payloads).
 */
function buildIco(images) {
  const headerSize = 6;
  const entrySize = 16;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // idReserved
  header.writeUInt16LE(1, 2); // idType (1 = ICO)
  header.writeUInt16LE(images.length, 4); // idCount

  let offset = headerSize + entrySize * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(entrySize);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // bWidth
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // bHeight
    entry.writeUInt8(0, 2); // bColorCount
    entry.writeUInt8(0, 3); // bReserved
    entry.writeUInt16LE(1, 4); // wPlanes
    entry.writeUInt16LE(32, 6); // wBitCount (32-bit RGBA PNG)
    entry.writeUInt32LE(data.length, 8); // dwBytesInRes
    entry.writeUInt32LE(offset, 12); // dwImageOffset
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map((img) => img.data)]);
}

async function writeAsset(relPath, buffer) {
  const absPath = path.join(ROOT, relPath);
  await mkdir(path.dirname(absPath), { recursive: true });
  await writeFile(absPath, buffer);
  console.log(`${relPath} (${buffer.length} bytes)`);
}

async function main() {
  const trimmedMark = await sharp(SOURCE_PATH).trim().png().toBuffer();

  // The thin-line skyline turns to mush below ~64px, so tab sizes use a pixel-aligned
  // filled silhouette of the same three-tower skyline, drawn on a 16-unit grid.
  const icoImages = await Promise.all(
    ICO_SIZES.map(async (size) => ({
      size,
      data: await sharp(Buffer.from(TINY_MARK_SVG), { density: 72 * (size / 16) })
        .resize(size, size, { kernel: sharp.kernel.nearest })
        .png()
        .toBuffer(),
    })),
  );
  await writeAsset("src/app/favicon.ico", buildIco(icoImages));

  // Modern browsers prefer this: transparent background, mark recolours with the browser's light/dark theme.
  await writeAsset("src/app/icon.svg", Buffer.from(ADAPTIVE_MARK_SVG));

  const [appleIcon, icon192, icon512, maskable512] = await Promise.all([
    renderTile(trimmedMark, 180),
    renderTile(trimmedMark, 192),
    renderTile(trimmedMark, 512),
    renderTile(trimmedMark, 512, { markRatio: MASKABLE_MARK_RATIO }),
  ]);

  await Promise.all([
    writeAsset("src/app/apple-icon.png", appleIcon),
    writeAsset("public/icons/icon-192.png", icon192),
    writeAsset("public/icons/icon-512.png", icon512),
    writeAsset("public/icons/maskable-512.png", maskable512),
  ]);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
