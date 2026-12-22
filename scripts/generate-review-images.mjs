import { readFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { chromium } from "playwright-core";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const visuals = JSON.parse(await readFile(join(root, "src/data/review-visuals.json"), "utf8"));
const sections = JSON.parse(await readFile(join(root, "src/data/review-image-sections.json"), "utf8"));
const logo = (await readFile(join(root, "public/assets/images/logo.svg"))).toString("base64");
const fontPaths = {
  manrope: "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  serif: "node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2",
  mono: "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
};
const fonts = Object.fromEntries(await Promise.all(
  Object.entries(fontPaths).map(async ([name, path]) => [name, (await readFile(join(root, path))).toString("base64")]),
));
const escape = (text) => text.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);

const common = `
  @font-face { font-family: Manrope; src: url(data:font/woff2;base64,${fonts.manrope}); font-weight: 100 900; }
  @font-face { font-family: SourceSerif; src: url(data:font/woff2;base64,${fonts.serif}); font-weight: 200 900; }
  @font-face { font-family: PlexMono; src: url(data:font/woff2;base64,${fonts.mono}); font-weight: 400; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #122034; background: #f9f8f5; font-family: Manrope, sans-serif; }
  .canvas { position: relative; overflow: hidden; width: 1200px; }
  .brand { display: flex; align-items: center; height: 46px; padding: 6px 12px; border-radius: 9px; background: #0b1c34; }
  .brand img { display: block; width: 170px; height: 34px; }
  .mono { font-family: PlexMono, monospace; text-transform: uppercase; letter-spacing: .12em; }
  .foot { color: #67717c; font: 400 14px PlexMono, monospace; letter-spacing: .04em; }
`;

function cover(data, number) {
  const { name, category, takeaway, points } = data;
  return `<!doctype html><html><head><style>${common}
    .canvas { height: 630px; background: linear-gradient(126deg, #fffdf9 12%, #f5f2eb 100%); }
    .canvas::before { content: ""; position: absolute; width: 500px; height: 500px; left: 620px; top: -285px; border: 1px solid #d5e0ef; border-radius: 50%; box-shadow: 0 0 0 55px #0057c806, 0 0 0 110px #0057c806, 0 0 0 165px #0057c805; }
    .top { position: absolute; top: 52px; left: 64px; right: 64px; display: flex; justify-content: space-between; align-items: center; }
    .edition { color: #647082; font-size: 13px; }
    .copy { position: absolute; left: 64px; top: 160px; width: 670px; height: 390px; }
    .eyebrow { color: #0057c8; font-size: 15px; }
    h1 { margin: 24px 0 13px; font: 650 68px/1.05 SourceSerif, Georgia, serif; letter-spacing: -.04em; }
    .review { margin: 0; font: 500 24px Manrope, sans-serif; color: #5b6673; }
    .rule { width: 56px; height: 4px; background: #e85914; margin: 32px 0 24px; border-radius: 4px; }
    .takeaway { margin: 0; max-width: 650px; color: #2c3747; font: 500 24px/1.45 Manrope, sans-serif; }
    .panel { position: absolute; right: 64px; top: 155px; width: 350px; height: 350px; border-radius: 18px; padding: 29px; background: linear-gradient(150deg, #122d4e, #0b1c34 75%); color: #fffdf9; box-shadow: 0 24px 50px #0b1c3424; }
    .panel-head { color: #b7c9dd; font-size: 12px; margin-bottom: 25px; }
    .lens { display: flex; align-items: center; gap: 16px; height: 69px; border-top: 1px solid #ffffff25; }
    .lens-number { color: #88b9ff; font: 400 13px PlexMono, monospace; }
    .lens-label { font: 650 18px Manrope, sans-serif; }
    .panel-accent { position: absolute; bottom: 29px; left: 29px; display: flex; gap: 7px; }
    .panel-accent i { width: 30px; height: 4px; border-radius: 4px; background: #e85914; }
    .panel-accent i + i { width: 13px; background: #8bb9f7; }
    .bottom { position: absolute; bottom: 46px; left: 64px; right: 64px; display: flex; justify-content: space-between; }
  </style></head><body><main class="canvas">
    <div class="top"><div class="brand"><img src="data:image/svg+xml;base64,${logo}" alt="MarTech Blog"></div><div class="edition mono">Independent software review / ${number}</div></div>
    <div class="copy" data-fit><div class="eyebrow mono">${escape(category)}</div><h1>${escape(name)}</h1><p class="review">Software review</p><div class="rule"></div><p class="takeaway">${escape(takeaway)}</p></div>
    <div class="panel"><div class="panel-head mono">The decision lens</div>${points.map((point, i) => `<div class="lens"><span class="lens-number">0${i + 1}</span><span class="lens-label">${escape(point.label)}</span></div>`).join("")}<div class="panel-accent"><i></i><i></i></div></div>
    <div class="bottom foot"><span>FEATURES / FIT / TRADE-OFFS</span><span>MARTECH.BLOG</span></div>
  </main></body></html>`;
}

function diagram(section, variant) {
  const [first, second] = section.labels;
  return `<!doctype html><html><head><style>${common}
    .canvas { height: 525px; background: linear-gradient(130deg, #f8f6f1, #ebece9); }
    .canvas::before { content: ""; position: absolute; width: 430px; height: 430px; right: -170px; top: -210px; border-radius: 50%; border: 1px solid #cad9ed; box-shadow: 0 0 0 55px #0057c806, 0 0 0 110px #0057c805; }
    .nodes { position: absolute; inset: 64px; display: grid; grid-template-columns: 1fr 112px 1fr; align-items: center; }
    .node { height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 40px; border: 1px solid #ddd9cf; border-radius: 28px; background: #fffdf9; box-shadow: 0 10px 24px #0b1c340b; }
    .icon { width: 98px; height: 98px; display: grid; place-items: center; border-radius: 28px; background: #e8f0fc; }
    .icon span { width: 46px; height: 46px; border: 7px solid #0057c8; border-radius: 12px; position: relative; }
    .node:last-child .icon { background: #fcf0e9; }
    .node:last-child .icon span { border-color: #e85914; border-radius: 50%; }
    .label { max-width: 100%; padding: 0 12px; white-space: nowrap; font: 750 72px/1.15 Manrope, sans-serif; letter-spacing: -.04em; }
    .connector { color: #0057c8; text-align: center; font: 600 90px/1 Manrope, sans-serif; }
  </style></head><body><main class="canvas">
    <div class="nodes"><div class="node" data-fit><div class="icon"><span></span></div><div class="label">${escape(first)}</div></div>
    <div class="connector">${variant === "features" ? "→" : "+"}</div>
    <div class="node" data-fit><div class="icon"><span></span></div><div class="label">${escape(second)}</div></div></div>
  </main></body></html>`;
}

const requested = process.argv.slice(2);
for (const slug of requested) {
  if (!Object.hasOwn(visuals, slug)) throw new Error(`Unknown review slug: ${slug}`);
}
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
});
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  let number = 0;
  for (const [slug, data] of Object.entries(visuals)) {
    number++;
    if (requested.length && !requested.includes(slug)) continue;
    if (!/^[a-z0-9-]+$/.test(slug) || !data.name || !data.category || !data.takeaway ||
        !Array.isArray(data.points) || data.points.length !== 3 ||
        data.points.some((point) => !point.label || !point.detail)) {
      throw new Error(`Invalid visual data for ${slug}`);
    }
    for (const variant of ["features", "decision"]) {
      const section = sections[slug]?.[variant];
      if (!section?.anchor || !section.caption || !Array.isArray(section.labels) ||
          section.labels.length !== 2 || section.labels.some((label) => !label)) {
        throw new Error(`Invalid ${variant} visual data for ${slug}`);
      }
    }
    const directory = join(root, "public/images/reviews", slug);
    await mkdir(directory, { recursive: true });
    for (const [filename, height, html] of [
      ["hero.png", 630, cover(data, String(number).padStart(2, "0"))],
      ["features.png", 525, diagram(sections[slug].features, "features")],
      ["decision.png", 525, diagram(sections[slug].decision, "decision")],
    ]) {
      await page.setViewportSize({ width: 1200, height });
      await page.setContent(html, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.locator("[data-fit]").evaluateAll((elements) =>
        elements.filter((el) => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
          .map((el) => ({ text: el.textContent, width: [el.clientWidth, el.scrollWidth], height: [el.clientHeight, el.scrollHeight] })),
      );
      if (overflow.length) throw new Error(`Text overflows in ${slug}/${filename}: ${JSON.stringify(overflow)}`);
      await page.screenshot({ path: join(directory, filename), type: "png" });
    }
    console.log(`Generated ${slug}`);
  }
} finally {
  await browser.close();
}
