import { chromium } from "playwright-core";
import fs from "node:fs/promises";
import path from "node:path";

const BASE_URL = process.env.AURA_BASE_URL || "http://localhost:3000";
const OUT_DIR = path.join(process.cwd(), "public", "editions");

function findChromeExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  return candidates[0];
}

async function renderEdition(browser, profile, outPath, width, height) {
  const page = await browser.newPage();
  const url =
    profile === "print"
      ? `${BASE_URL}/issue/001/magazine-pdf/print`
      : `${BASE_URL}/issue/001/magazine-pdf`;
  console.log(`Rendering ${profile} edition from ${url}...`);

  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((res) => {
          img.addEventListener("load", res, { once: true });
          img.addEventListener("error", res, { once: true });
        });
      })
    );
  });

  // Ensure exact page size without extra browser margins
  await page.addStyleTag({
    content: `@page { size: ${width} ${height}; margin: 0; }`,
  });

  await page.pdf({
    path: outPath,
    width,
    height,
    printBackground: true,
    margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
    preferCSSPageSize: true,
  });

  const stat = await fs.stat(outPath);
  console.log(`Saved ${outPath} (${Math.round(stat.size / 1024)} KB)`);
  await page.close();
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    executablePath: findChromeExecutable(),
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  try {
    const digitalPath = path.join(OUT_DIR, "AURA-Issue-001-Digital.pdf");
    const printPath = path.join(OUT_DIR, "AURA-Issue-001-Print.pdf");

    await renderEdition(browser, "digital", digitalPath, "210mm", "297mm");
    await renderEdition(browser, "print", printPath, "216mm", "303mm");

    // Also copy Digital edition to project root filename
    await fs.copyFile(
      digitalPath,
      path.join(process.cwd(), "AURA-Issue-001-The-Inner-Universe.pdf")
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
