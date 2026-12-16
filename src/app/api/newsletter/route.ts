import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";

function clean(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLength);
}

async function deliverSubscriber(email: string) {
  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "website_newsletter", subscribedAt: new Date().toISOString() }),
    });
    if (!response.ok) return false;
  }

  const apiKey = process.env.NOTION_API_KEY;
  const dataSourceId = process.env.NOTION_NEWSLETTER_DATA_SOURCE_ID;
  if (apiKey && dataSourceId) {
    const response = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Notion-Version": "2025-09-03",
      },
      body: JSON.stringify({
        parent: { type: "data_source_id", data_source_id: dataSourceId },
        properties: {
          Email: { title: [{ text: { content: email } }] },
          Source: { rich_text: [{ text: { content: "Website newsletter" } }] },
          Subscribed: { date: { start: new Date().toISOString() } },
        },
      }),
    });
    if (!response.ok && !webhookUrl) return false;
  }

  return Boolean(webhookUrl || (apiKey && dataSourceId));
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
    }

    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const email = clean(body.email, 160).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Please provide a valid email address." }, { status: 400 });
    }

    const delivered = await deliverSubscriber(email);
    if (!delivered) {
      const subject = encodeURIComponent("Newsletter Subscription — TISH");
      const bodyText = encodeURIComponent(`Please subscribe this email to the TISH newsletter: ${email}`);
      return NextResponse.json(
        {
          ok: false,
          error: "Newsletter subscription is not configured yet.",
          mailtoUrl: `mailto:${siteConfig.email}?subject=${subject}&body=${bodyText}`,
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Subscription could not be completed. Please try again." },
      { status: 500 }
    );
  }
}
