import { chromium } from "playwright-core";
import { PDFDocument } from "pdf-lib";
import fs from "node:fs/promises";
import path from "node:path";

const BASE_URL = "http://localhost:3000";
const QA_DIR = path.join(
  "C:\\Users\\hitech\\.gemini\\antigravity\\brain\\f1ac7c93-9477-4d0c-b207-7e97fd300e95\\scratch\\pdf_pages"
);

async function main() {
  await fs.mkdir(QA_DIR, { recursive: true });

  // 1. Validate actual PDF files with pdf-lib
  const digitalBytes = await fs.readFile(
    path.join(process.cwd(), "public", "editions", "AURA-Issue-001-Digital.pdf")
  );
  const printBytes = await fs.readFile(
    path.join(process.cwd(), "public", "editions", "AURA-Issue-001-Print.pdf")
  );

  const digitalDoc = await PDFDocument.load(digitalBytes);
  const printDoc = await PDFDocument.load(printBytes);

  console.log(`Digital PDF pages: ${digitalDoc.getPageCount()}, size: ${Math.round(digitalBytes.length / 1024)} KB`);
  console.log(`Print PDF pages: ${printDoc.getPageCount()}, size: ${Math.round(printBytes.length / 1024)} KB`);

  const dPage0 = digitalDoc.getPage(0).getSize();
  const pPage0 = printDoc.getPage(0).getSize();
  console.log(`Digital page 1 pt: ${Math.round(dPage0.width)}x${Math.round(dPage0.height)}`);
  console.log(`Print page 1 pt: ${Math.round(pPage0.width)}x${Math.round(pPage0.height)}`);

  // 2. Render every .mag-page to PNG and check overflow + broken images + text completeness
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
    await page.goto(`${BASE_URL}/issue/001/magazine-pdf`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page.evaluate(() => document.fonts.ready);

    const audit = await page.evaluate(() => {
      const pages = Array.from(document.querySelectorAll(".mag-page"));
      const imgs = Array.from(document.images);
      const brokenImgs = imgs
        .filter((i) => !i.complete || i.naturalWidth === 0)
        .map((i) => i.getAttribute("src"));

      const pageDetails = pages.map((el, idx) => {
        const overflowY = el.scrollHeight - el.clientHeight;
        const textLen = (el.textContent || "").trim().length;
        return {
          page: idx + 1,
          clientHeight: el.clientHeight,
          scrollHeight: el.scrollHeight,
          overflowY,
          textLen,
        };
      });

      const fullText = document.body.innerText || "";
      return { totalPages: pages.length, brokenImgs, pageDetails, fullTextLen: fullText.length, fullText };
    });

    console.log(`DOM .mag-page count: ${audit.totalPages}`);
    console.log(`Broken images: ${audit.brokenImgs.length}`, audit.brokenImgs);

    const overflows = audit.pageDetails.filter((p) => p.overflowY > 3);
    console.log(`Pages with vertical overflow (>3px): ${overflows.length}`, overflows);

    const emptyPages = audit.pageDetails.filter((p) => p.textLen < 20);
    console.log(`Near-empty pages (<20 chars): ${emptyPages.length}`, emptyPages);

    // Screenshot every page
    const pageLocators = page.locator(".mag-page");
    const count = await pageLocators.count();
    for (let i = 0; i < count; i++) {
      const num = String(i + 1).padStart(2, "0");
      await pageLocators.nth(i).screenshot({
        path: path.join(QA_DIR, `page_${num}.png`),
      });
    }
    console.log(`Rendered ${count} page PNGs to ${QA_DIR}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
