import { NextResponse } from "next/server";
import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import fs from "node:fs/promises";
import path from "node:path";
import { ALL_ARTICLES } from "@/data/articles";

async function loadCyrillicFontBytes(): Promise<Uint8Array | null> {
  const fontPath = path.join(process.cwd(), "data", "fonts", "arial.ttf");
  try {
    const buf = await fs.readFile(/*turbopackIgnore: true*/ fontPath);
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

async function loadPublicJpg(relPath: string): Promise<Uint8Array | null> {
  const clean = relPath.replace(/^\//, "");
  const full = path.join(process.cwd(), "public", clean);
  try {
    const buf = await fs.readFile(/*turbopackIgnore: true*/ full);
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = (current + " " + w).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function GET() {
  try {
    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    const fontBytes = await loadCyrillicFontBytes();
    if (!fontBytes) {
      return NextResponse.json(
        { error: "PDF font configuration missing on server." },
        { status: 500 }
      );
    }

    const font = await pdfDoc.embedFont(fontBytes);

    const ivory = rgb(0.96, 0.945, 0.914);
    const forest = rgb(0.204, 0.282, 0.235);
    const charcoal = rgb(0.16, 0.169, 0.157);
    const gold = rgb(0.714, 0.608, 0.408);

    // Cache embedded images
    const imageCache = new Map<string, Awaited<ReturnType<typeof pdfDoc.embedJpg>>>();
    const getEmbeddedImage = async (rel: string) => {
      if (imageCache.has(rel)) return imageCache.get(rel)!;
      const bytes = await loadPublicJpg(rel);
      if (!bytes) return null;
      const embedded = await pdfDoc.embedJpg(bytes);
      imageCache.set(rel, embedded);
      return embedded;
    };

    // Cover Page (A4 Landscape Spread Feel: 842 x 595)
    const cover = pdfDoc.addPage([842, 595]);
    cover.drawRectangle({ x: 0, y: 0, width: 842, height: 595, color: ivory });

    const coverImg = await getEmbeddedImage("/images/mountain-summit-meditation.jpg");
    if (coverImg) {
      cover.drawImage(coverImg, { x: 421, y: 0, width: 421, height: 595 });
    }

    cover.drawText("AURA", { x: 56, y: 495, size: 46, font, color: charcoal });
    cover.drawText("ДОТООД СЭРЭХҮЙН УРЛАГ · ДУГААР 001", {
      x: 56,
      y: 465,
      size: 10,
      font,
      color: gold,
    });
    cover.drawText("Дотоод Ертөнц", {
      x: 56,
      y: 330,
      size: 32,
      font,
      color: forest,
    });
    for (const [idx, line] of wrapText(
      "Ухамсар, эрч хүч, хөдөлгөөн ба дотоод сэрэхүйн уялдааг судлах 15 бүрэн эсээ.",
      48
    ).entries()) {
      cover.drawText(line, { x: 56, y: 295 - idx * 16, size: 11, font, color: charcoal });
    }
    cover.drawText("ӨВӨЛ 2026 · УЛААНБААТАР · ЦААСАН БА ДИЖИТАЛ ХЭВЛЭЛ", {
      x: 56,
      y: 52,
      size: 9,
      font,
      color: gold,
    });

    // 15 Two-Page Spreads (842 x 595 Landscape)
    for (const article of ALL_ARTICLES) {
      const page = pdfDoc.addPage([842, 595]);
      page.drawRectangle({ x: 0, y: 0, width: 842, height: 595, color: ivory });

      // Left Page: Editorial Photo
      const img = await getEmbeddedImage(article.heroImage);
      if (img) {
        page.drawImage(img, { x: 36, y: 80, width: 355, height: 445 });
      }
      page.drawText(
        `${String(article.orderInIssue).padStart(2, "0")} · ${article.issueSectionLabel}`,
        { x: 36, y: 542, size: 8.5, font, color: gold }
      );
      page.drawText(`AURA · ДУГААР 001`, { x: 36, y: 42, size: 8.5, font, color: charcoal });

      // Center Gutter Line
      page.drawLine({
        start: { x: 421, y: 24 },
        end: { x: 421, y: 571 },
        thickness: 0.5,
        color: gold,
        opacity: 0.35,
      });

      // Right Page: Title, Pull Quote, Body
      let y = 540;
      page.drawText(
        `${article.author.name} · ${article.readingTimeMinutes} мин унших · ${article.epistemicLabel}`,
        { x: 452, y, size: 8.5, font, color: gold }
      );
      y -= 24;

      for (const line of wrapText(article.title, 34)) {
        page.drawText(line, { x: 452, y, size: 17, font, color: forest });
        y -= 21;
      }
      y -= 8;

      // Pull quote
      for (const line of wrapText(`“${article.pullQuote}”`, 50)) {
        page.drawText(line, { x: 452, y, size: 10.5, font, color: forest });
        y -= 14;
      }
      y -= 12;

      const bodyText = [
        article.excerpt,
        ...article.sections.slice(0, 2).flatMap((s) => [s.heading + ".", ...s.paragraphs]),
      ].join(" ");

      for (const line of wrapText(bodyText, 56)) {
        if (y < 52) break;
        page.drawText(line, { x: 452, y, size: 9.5, font, color: charcoal });
        y -= 13.5;
      }

      page.drawText(`${String(article.orderInIssue + 1).padStart(2, "0")}`, {
        x: 785,
        y: 42,
        size: 8.5,
        font,
        color: charcoal,
      });
    }

    const pdfBytes = await pdfDoc.save();
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="AURA-Issue-001-The-Inner-Universe.pdf"',
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to generate PDF edition.", detail: String(err) },
      { status: 500 }
    );
  }
}
