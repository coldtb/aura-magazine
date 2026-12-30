import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");

interface SubscriberRecord {
  email: string;
  subscribedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function readSubscribers(): Promise<SubscriberRecord[]> {
  try {
    const raw = await fs.readFile(SUBSCRIBERS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const subscribers = await readSubscribers();
  return NextResponse.json({ count: subscribers.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Хүчинтэй имэйл хаяг оруулна уу." },
        { status: 400 }
      );
    }

    await fs.mkdir(DATA_DIR, { recursive: true });
    const subscribers = await readSubscribers();

    if (subscribers.some((s) => s.email === email)) {
      return NextResponse.json(
        {
          alreadySubscribed: true,
          message: "Энэ имэйл хаяг аль хэдийн бүртгэлтэй байна.",
        },
        { status: 200 }
      );
    }

    const updated: SubscriberRecord[] = [
      ...subscribers,
      { email, subscribedAt: new Date().toISOString() },
    ];

    await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(updated, null, 2), "utf-8");

    return NextResponse.json(
      {
        subscribed: true,
        message: "Та AURA сэтгүүлийн мэдээллийн товхимолд амжилттай бүртгэгдлээ.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Хүсэлтийг боловсруулах явцад алдаа гарлаа." },
      { status: 500 }
    );
  }
}
