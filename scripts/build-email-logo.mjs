// Builds the email logo from the site's brand mark (public/assets/logo3.png, white F on transparent).
//
//   node scripts/build-email-logo.mjs
//
// Writes, at 2x for retina (shown at 48x48 in the emails):
//   public/email/logo@2x.png  static mark on a dark rounded tile
//   public/email/logo@2x.gif  same tile; one soft cyan-to-violet glint sweeps the F, then it rests.
//                             Frame 1 is the clean static mark, which is all Outlook desktop shows.
//
// The tile is dark (#1c1917 on the #0c0a09 page) so the white mark never disappears when a mail
// client forces a light background. Uses sharp, which ships with Next.js.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SIZE = 96; // 2x of the 48px display size
const MARK = 62; // the F inside the tile
const RADIUS = 22;
const PAGE = "#0c0a09";
const TILE = "#1c1917";
const BORDER = "#292524";
const OUT = new URL("../public/email/", import.meta.url);

const tileSvg = (corner) => Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
       ${corner ? `<rect width="${SIZE}" height="${SIZE}" fill="${corner}"/>` : ""}
       <rect x="0.5" y="0.5" width="${SIZE - 1}" height="${SIZE - 1}" rx="${RADIUS}" fill="${TILE}" stroke="${BORDER}"/>
     </svg>`,
);

// A diagonal band of light at horizontal offset x (in mark pixels)
const glintSvg = (x) => Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${MARK}" height="${MARK}">
       <defs>
         <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
           <stop offset="0" stop-color="#a5f3fc" stop-opacity="0"/>
           <stop offset="0.35" stop-color="#a5f3fc" stop-opacity="0.85"/>
           <stop offset="0.65" stop-color="#d8b4fe" stop-opacity="0.85"/>
           <stop offset="1" stop-color="#d8b4fe" stop-opacity="0"/>
         </linearGradient>
       </defs>
       <rect x="${x}" y="-${MARK}" width="${MARK * 0.45}" height="${MARK * 3}" fill="url(#g)" transform="rotate(20 ${MARK / 2} ${MARK / 2})"/>
     </svg>`,
);

const mark = await sharp(new URL("../public/assets/logo3.png", import.meta.url).pathname)
    .resize(MARK, MARK, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

const frame = async (glintX, corner) => {
    const lit = glintX === null
        ? mark
        : await sharp(mark).composite([{ input: glintSvg(glintX), blend: "atop" }]).png().toBuffer();
    const offset = Math.round((SIZE - MARK) / 2);
    return sharp(tileSvg(corner)).composite([{ input: lit, left: offset, top: offset }]).png().toBuffer();
};

await mkdir(OUT, { recursive: true });

// Static PNG: transparent corners, so the rounded tile sits cleanly on any background
await sharp(await frame(null, null)).toFile(new URL("logo@2x.png", OUT).pathname);

// Animated GIF: GIF transparency is 1-bit, so the corners are filled with the page colour
const STEPS = 14;
const frames = [await frame(null, PAGE)];
const delays = [1800];
for (let i = 0; i <= STEPS; i++) {
    const x = -MARK * 0.6 + (MARK * 1.8 * i) / STEPS;
    frames.push(await frame(x, PAGE));
    delays.push(45);
}
frames.push(await frame(null, PAGE));
delays.push(3200);

await sharp(frames, { join: { animated: true } })
    .gif({ loop: 0, delay: delays, effort: 10, colours: 128 })
    .toFile(new URL("logo@2x.gif", OUT).pathname);

console.log("wrote public/email/logo@2x.png and public/email/logo@2x.gif");
