// Usage: node scripts/text-to-png.mjs <text file> <png file>   Draws saved terminal output as an image.
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const [input, output] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1100, height: 200 }, deviceScaleFactor: 2 });
await page.setContent('<pre style="margin:0;padding:20px;background:#111;color:#eee;font:14px/1.5 Menlo,monospace;white-space:pre-wrap"></pre><style>body{margin:0}</style>');
await page.locator("pre").evaluate((el, text) => (el.textContent = text), readFileSync(input, "utf8"));
await page.screenshot({ path: output, fullPage: true });
await browser.close();
