import { chromium } from 'playwright';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const SITE_DIR = '_site';
const OUTPUT_DIR = 'screenshots';

const viewports = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 390, height: 844 }
};

const files = await readdir(SITE_DIR, { recursive: true });

const routes = files
  .filter(file => file.endsWith('.html'))
  .map(file => '/' + file.replace(/index\.html$/, ''))
  .sort();

const browser = await chromium.launch();

try {
  for (const [device, viewport] of Object.entries(viewports)) {
    const output = path.join(OUTPUT_DIR, device);
    await mkdir(output, { recursive: true });

    const page = await browser.newPage({
      viewport,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce'
    });

    for (const route of routes) {
      const filename = route
        .replace(/^\/|\/$/g, '')
        .replace(/\.html$/, '')
        .replaceAll('/', '-') || 'home';

      console.log(`[${device}] ${route}`);

      const response = await page.goto(
        new URL(route, BASE_URL).href,
        { waitUntil: 'load' }
      );

      if (!response?.ok()) {
        throw new Error(
          `Failed to load ${route}: ${response?.status()}`
        );
      }

      await page.evaluate(() => document.fonts.ready);

      await page.screenshot({
        path: path.join(output, `${filename}.png`),
        fullPage: true,
        animations: 'disabled'
      });
    }

    await page.close();
  }
} finally {
  await browser.close();
}

console.log('Screenshots complete!');
