import { fileURLToPath } from "node:url";
import sharp from "sharp";

const images = new URL(
  "../../public/images/radio/2026-12-02-power-logger-w1aw-1/",
  import.meta.url,
);

const screenshot = await sharp(fileURLToPath(new URL("operation-layout.webp", images)))
  .resize({ width: 672 })
  .png()
  .toBuffer({ resolveWithObject: true });
const screenshotTop = Math.round((630 - screenshot.info.height) / 2);

const card = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <style>
      text { font-family: Inter, system-ui, sans-serif; fill: #f7f4ee; }
      .kicker { font-size: 22px; font-weight: 700; letter-spacing: 2px; fill: #8cd8e4; }
      .call { font-size: 99px; font-weight: 850; letter-spacing: -4px; }
      .app { font-size: 52px; font-weight: 750; letter-spacing: -1px; }
      .description { font-size: 29px; font-weight: 500; fill: #bfced3; }
      .author { font-size: 20px; font-weight: 650; letter-spacing: 1.5px; fill: #8cd8e4; }
    </style>
    <rect width="1200" height="630" fill="#10252f"/>
    <path d="M56 92h57" stroke="#64cbdc" stroke-width="5"/>
    <text x="56" y="136" class="kicker">RHODE ISLAND · WAS250</text>
    <text x="52" y="247" class="call">W1AW/1</text>
    <text x="56" y="313" class="app">Power Logger</text>
    <text x="56" y="374" class="description">Elecraft K4 · CW messages</text>
    <text x="56" y="543" class="author">N1RWJ</text>
    <rect x="472" y="${screenshotTop - 8}" width="688" height="${screenshot.info.height + 16}" rx="12" fill="#203e4a" stroke="#47717e" stroke-width="2"/>
  </svg>
`);

await sharp(card)
  .composite([{ input: screenshot.data, left: 480, top: screenshotTop }])
  .png({ compressionLevel: 9 })
  .toFile(fileURLToPath(new URL("share.png", images)));
