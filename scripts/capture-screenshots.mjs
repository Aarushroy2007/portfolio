import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const TARGETS_PATH = path.join(__dirname, "screenshot-targets.json");
const OUTPUT_DIR = path.join(ROOT_DIR, "public", "screenshots");

const VIEWPORT_WIDTH = 1440;
const VIEWPORT_HEIGHT = 810;
const OUTPUT_WIDTH = 1280;
const OUTPUT_HEIGHT = 720;
const WEBP_QUALITY = 0.8;
const MIN_VALID_BYTES = 8 * 1024;
const DEFAULT_DELAY_MS = 1500;

async function convertPngToWebpInChromium(converterPage, pngBuffer) {
  const pngBase64 = pngBuffer.toString("base64");
  const webpDataUrl = await converterPage.evaluate(
    async ({ base64, width, height, quality }) => {
      const img = new Image();
      img.decoding = "sync";
      const loaded = new Promise((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Failed to decode PNG in Chromium"));
      });
      img.src = `data:image/png;base64,${base64}`;
      await loaded;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Canvas 2D context unavailable");
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, width, height);
      return canvas.toDataURL("image/webp", quality);
    },
    {
      base64: pngBase64,
      width: OUTPUT_WIDTH,
      height: OUTPUT_HEIGHT,
      quality: WEBP_QUALITY,
    }
  );

  const prefix = "data:image/webp;base64,";
  if (!webpDataUrl || !webpDataUrl.startsWith(prefix)) {
    throw new Error("Chromium canvas did not produce a valid image/webp data URL");
  }
  return Buffer.from(webpDataUrl.slice(prefix.length), "base64");
}

async function main() {
  const rawTargets = await fs.readFile(TARGETS_PATH, "utf8");
  const allTargets = JSON.parse(rawTargets);

  const requestedSlugs = process.argv
    .slice(2)
    .map((arg) => arg.trim())
    .filter((arg) => arg && !arg.startsWith("-"));

  const targets =
    requestedSlugs.length > 0
      ? allTargets.filter((t) => requestedSlugs.includes(t.slug))
      : allTargets;

  if (requestedSlugs.length > 0 && targets.length === 0) {
    console.error(
      `[FAIL] Unknown target slug(s): ${requestedSlugs.join(", ")} (available: ${allTargets.map((t) => t.slug).join(", ")})`
    );
    process.exit(1);
  }

  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const converterContext = await browser.newContext();
  const converterPage = await converterContext.newPage();
  await converterPage.goto("about:blank");

  let hasFailures = false;

  try {
    for (const target of targets) {
      const {
        slug,
        url,
        delayMs = DEFAULT_DELAY_MS,
        waitFor,
        colorScheme,
      } = target;
      const outputPath = path.join(OUTPUT_DIR, `${slug}.webp`);

      const context = await browser.newContext({
        viewport: { width: VIEWPORT_WIDTH, height: VIEWPORT_HEIGHT },
        reducedMotion: "reduce",
        ...(colorScheme ? { colorScheme } : {}),
      });

      const page = await context.newPage();

      try {
        const response = await page.goto(url, {
          waitUntil: "load",
          timeout: 30000,
        });

        const status = response ? response.status() : 0;
        if (!response || status >= 400) {
          throw new Error(`HTTP ${status || "NO_RESPONSE"}`);
        }

        try {
          await page.waitForLoadState("networkidle", { timeout: 10000 });
        } catch {
          // Ignore networkidle timeout as instructed
        }

        if (waitFor) {
          await page.waitForSelector(waitFor, {
            state: "visible",
            timeout: 15000,
          });
        }

        if (delayMs > 0) {
          await page.waitForTimeout(delayMs);
        }

        const pngBuffer = await page.screenshot({
          type: "png",
          fullPage: false,
        });

        const webpBuffer = await convertPngToWebpInChromium(
          converterPage,
          pngBuffer
        );

        if (webpBuffer.byteLength < MIN_VALID_BYTES) {
          throw new Error(
            `Image too small (${(webpBuffer.byteLength / 1024).toFixed(1)} KB < 8.0 KB, likely blank page)`
          );
        }

        await fs.writeFile(outputPath, webpBuffer);
        const sizeKb = (webpBuffer.byteLength / 1024).toFixed(1);
        console.log(
          `[OK]   ${slug} -> public/screenshots/${slug}.webp (${OUTPUT_WIDTH}x${OUTPUT_HEIGHT}, ${sizeKb} KB) [${url}]`
        );
      } catch (err) {
        hasFailures = true;
        const reason = err instanceof Error ? err.message : String(err);
        console.error(
          `[FAIL] ${slug} (${url}) — ${reason} (kept existing image if present)`
        );
      } finally {
        await context.close();
      }
    }
  } finally {
    await converterContext.close();
    await browser.close();
  }

  if (hasFailures) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(
    `[FAIL] Fatal screenshot runner error: ${err instanceof Error ? err.message : String(err)}`
  );
  process.exit(1);
});
