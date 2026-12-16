import { NextResponse } from "next/server";
import {
  academyLeadInterests,
  computerLiteracyLevels,
  educationBackgrounds,
  getPathway,
} from "@/data/academy";
import { siteConfig, whatsappBaseUrl } from "@/data/site";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    if (hits.size > 500) {
      for (const [key, value] of hits.entries()) {
        if (value.resetAt < now) hits.delete(key);
      }
    }
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function clean(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLength);
}

function whatsappFallback(payload: {
  fullName: string;
  email: string;
  phone: string;
  interestLabel: string;
  pathwayName: string;
  literacy: string;
  education: string;
  message: string;
}) {
  const lines = [
    `Hi TISH, I'm reaching out about TISH Academy (${payload.interestLabel}).`,
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone/WhatsApp: ${payload.phone}` : "",
    payload.pathwayName ? `Pathway of interest: ${payload.pathwayName}` : "",
    payload.literacy ? `Computer literacy: ${payload.literacy}` : "",
    payload.education ? `Education background: ${payload.education}` : "",
    payload.message ? `Notes: ${payload.message}` : "",
  ].filter(Boolean);
  return `${whatsappBaseUrl}?text=${encodeURIComponent(lines.join("\n").slice(0, 1600))}`;
}

async function deliver(payload: Record<string, unknown>) {
  const webhook = process.env.ACADEMY_LEAD_WEBHOOK_URL || process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET
          ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify({ ...payload, source: "tish_academy_website", site: siteConfig.url }),
    });
    if (!res.ok) return false;
  }

  const apiKey = process.env.NOTION_API_KEY;
  const dataSourceId = process.env.NOTION_ACADEMY_LEADS_DATA_SOURCE_ID;
  if (apiKey && dataSourceId) {
    const richText = (value: string) => (value ? [{ text: { content: value.slice(0, 2000) } }] : []);
    const properties: Record<string, unknown> = {
      Name: { title: richText(String(payload.fullName || "")) },
      Email: { email: String(payload.email || "") },
      Interest: { rich_text: richText(String(payload.interestLabel || "")) },
      Pathway: { rich_text: richText(String(payload.pathwayName || "")) },
      Literacy: { rich_text: richText(String(payload.literacy || "")) },
      Education: { rich_text: richText(String(payload.education || "")) },
      Message: { rich_text: richText(String(payload.message || "")) },
      Consent: { checkbox: true },
      Source: { rich_text: richText("TISH Academy website") },
      Submitted: { date: { start: String(payload.submittedAt || new Date().toISOString()) } },
    };
    if (payload.phone) properties.Phone = { phone_number: String(payload.phone) };
    const res = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Notion-Version": "2025-09-03",
      },
      body: JSON.stringify({
        parent: { type: "data_source_id", data_source_id: dataSourceId },
        properties,
      }),
    });
    if (!res.ok && !webhook) return false;
  }

  return Boolean(webhook || (apiKey && dataSourceId));
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });

    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const fullName = clean(body.fullName, 120);
    const email = clean(body.email, 160).toLowerCase();
    const phone = clean(body.phone, 40);
    const interest = clean(body.interest, 80);
    const pathwaySlug = clean(body.pathway, 140);
    const literacy = clean(body.literacy, 80);
    const education = clean(body.education, 80);
    const message = clean(body.message, 2000);
    const consent = body.consent === true;

    const interestOption = academyLeadInterests.find((item) => item.value === interest);
    const pathway = pathwaySlug ? getPathway(pathwaySlug) : undefined;
    const errors: string[] = [];

    if (fullName.length < 2) errors.push("Please provide your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Please provide a valid email address.");
    if (phone && !/^[+\d\s().-]{7,40}$/.test(phone)) errors.push("Please provide a valid phone number.");
    if (!interestOption) errors.push("Please select what you would like to do.");
    if (literacy && !computerLiteracyLevels.includes(literacy)) errors.push("Please select a valid computer literacy level.");
    if (education && !educationBackgrounds.includes(education)) errors.push("Please select a valid education background.");
    if (!consent) errors.push("Consent is required to submit this form.");

    if (errors.length > 0 || !interestOption) {
      return NextResponse.json({ ok: false, error: errors[0] || "Please check the form." }, { status: 400 });
    }

    const payload = {
      fullName,
      email,
      phone,
      interest: interestOption.value,
      interestLabel: interestOption.label,
      pathway: pathway?.slug || "Undecided",
      pathwayName: pathway?.title || "Undecided / advice needed",
      literacy: literacy || "Not specified",
      education: education || "Not specified",
      message,
      consent: true,
      submittedAt: new Date().toISOString(),
    };

    const ok = await deliver(payload);
    if (!ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Academy form delivery is not configured yet.",
          whatsappUrl: whatsappFallback(payload),
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try WhatsApp or email." },
      { status: 500 }
    );
  }
}
