import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const profile = searchParams.get("profile") === "print" ? "print" : "digital";

  const filename =
    profile === "print"
      ? "AURA-Issue-001-Print.pdf"
      : "AURA-Issue-001-Digital.pdf";

  const filePath = path.join(process.cwd(), "public", "editions", filename);

  try {
    const pdfBytes = await fs.readFile(/*turbopackIgnore: true*/ filePath);
    return new NextResponse(pdfBytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json(
      { error: `PDF edition (${filename}) is not generated yet.` },
      { status: 404 }
    );
  }
}
