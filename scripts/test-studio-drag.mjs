import { chromium } from "playwright-core";
import assert from "node:assert/strict";

async function main() {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto("http://localhost:3000/issue/001/print", { waitUntil: "networkidle" });

    // 1. Click "Засварлах горим"
    await page.getByRole("button", { name: "Засварлах горим" }).click();

    // 2. Click Page 2 so it's selected, then click "Зураг нэмэх"
    await page.locator('[data-studio-page="2"]').click({ position: { x: 40, y: 40 } });
    await page.getByRole("button", { name: "Зураг нэмэх" }).click();

    // 3. Pick first gallery image
    await page.locator('.fixed.inset-0 button img').first().click();

    const imgWrap = page.locator('[data-custom-img-id]').first();
    const overlay = page.locator('[data-custom-overlay-id]').first();
    await imgWrap.waitFor({ state: "visible" });
    await overlay.waitFor({ state: "visible" });

    // 4. Verify z-index is behind text (5 vs 20)
    const zImg = await imgWrap.evaluate((el) => getComputedStyle(el).zIndex);
    const zText = await page.locator('[data-studio-page="2"] [data-studio-block]').first().evaluate((el) => getComputedStyle(el).zIndex);
    console.log(`z-index check -> customImg: ${zImg}, textBlock: ${zText}`);
    assert.equal(zImg, "5");
    assert.equal(zText, "20");

    // 5. Drag bottom-right corner handle by +140px
    const beforeBox = await imgWrap.boundingBox();
    const seHandle = overlay.locator('[title="Булангаас чирж хэмжээ өөрчлөх"]');
    const seBox = await seHandle.boundingBox();

    await page.mouse.move(seBox.x + seBox.width / 2, seBox.y + seBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(seBox.x + seBox.width / 2 + 140, seBox.y + seBox.height / 2 + 100, { steps: 10 });
    await page.mouse.up();

    const afterResizeBox = await imgWrap.boundingBox();
    console.log(`Resize width: ${beforeBox.width} -> ${afterResizeBox.width}`);
    assert.ok(afterResizeBox.width >= beforeBox.width + 120, "Corner drag must resize width!");

    // 6. Drag top "⋮⋮ Зөөх" pill by +80px, +60px
    const dragPill = overlay.getByText("⋮⋮ Зөөх");
    const pillBox = await dragPill.boundingBox();

    await page.mouse.move(pillBox.x + pillBox.width / 2, pillBox.y + pillBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(pillBox.x + pillBox.width / 2 + 80, pillBox.y + pillBox.height / 2 + 60, { steps: 10 });
    await page.mouse.up();

    const afterMoveBox = await imgWrap.boundingBox();
    console.log(`Move position: (${afterResizeBox.x}, ${afterResizeBox.y}) -> (${afterMoveBox.x}, ${afterMoveBox.y})`);
    assert.ok(afterMoveBox.x >= afterResizeBox.x + 60, "Drag pill must move X!");
    assert.ok(afterMoveBox.y >= afterResizeBox.y + 45, "Drag pill must move Y!");

    console.log("ALL REAL CHROME DRAG & RESIZE TESTS PASSED!");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
