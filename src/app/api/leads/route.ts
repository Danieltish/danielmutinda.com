import { NextResponse } from "next/server";
import { services } from "@/data/services";
import {
  budgetOptions,
  leadIntents,
  siteConfig,
  timelineOptions,
  whatsappBaseUrl,
} from "@/data/site";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || entry.resetAt < now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    if (rateLimitStore.size > 500) {
      for (const [key, value] of rateLimitStore.entries()) {
        if (value.resetAt < now) rateLimitStore.delete(key);
      }
    }
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function clean(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function buildWhatsappUrl(payload: {
  intentLabel: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceName: string;
  budget: string;
  timeline: string;
  message: string;
}) {
  const lines = [
    `Hi TISH, I'm reaching out from your website (${payload.intentLabel}).`,
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone/WhatsApp: ${payload.phone}` : "",
    payload.company ? `Company: ${payload.company}` : "",
    `Service: ${payload.serviceName}`,
    `Budget: ${payload.budget}`,
    `Timeline: ${payload.timeline}`,
    `Details: ${payload.message}`,
  ].filter(Boolean);

  const text = lines.join("\n").slice(0, 1600);
  return `${whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

async function deliverToNotion(payload: Record<string, unknown>) {
  const apiKey = process.env.NOTION_API_KEY;
  const dataSourceId = process.env.NOTION_LEADS_DATA_SOURCE_ID;
  if (!apiKey || !dataSourceId) return false;

  const richText = (value: string) =>
    value ? [{ text: { content: value.slice(0, 2000) } }] : [];

  const properties: Record<string, unknown> = {
    Name: { title: richText(String(payload.fullName || "")) },
    Email: { email: String(payload.email || "") },
    Company: { rich_text: richText(String(payload.company || "")) },
    Service: { rich_text: richText(String(payload.serviceName || "")) },
    Intent: { rich_text: richText(String(payload.intentLabel || "")) },
    Budget: { rich_text: richText(String(payload.budget || "")) },
    Timeline: { rich_text: richText(String(payload.timeline || "")) },
    Message: { rich_text: richText(String(payload.message || "")) },
    Consent: { checkbox: true },
    Source: { rich_text: richText(String(payload.source || "website")) },
    Submitted: { date: { start: String(payload.submittedAt || new Date().toISOString()) } },
  };

  if (payload.phone) {
    properties.Phone = { phone_number: String(payload.phone) };
  }

  const response = await fetch("https://api.notion.com/v1/pages", {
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

  if (!response.ok) {
    return false;
  }
  return true;
}

async function deliverLead(payload: Record<string, unknown>) {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET
          ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify({ ...payload, site: siteConfig.url }),
    });
    if (!response.ok) return false;
  }

  if (process.env.NOTION_API_KEY && process.env.NOTION_LEADS_DATA_SOURCE_ID) {
    const notionOk = await deliverToNotion(payload);
    if (!notionOk && !webhookUrl) return false;
  }

  return Boolean(
    webhookUrl ||
      (process.env.NOTION_API_KEY && process.env.NOTION_LEADS_DATA_SOURCE_ID)
  );
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
    }

    // Honeypot: silently accept bot submissions without storing them
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const fullName = clean(body.fullName, 120);
    const email = clean(body.email, 160).toLowerCase();
    const phone = clean(body.phone, 40);
    const company = clean(body.company, 120);
    const serviceSlug = clean(body.service, 120);
    const intent = clean(body.intent, 60);
    const budget = clean(body.budget, 80);
    const timeline = clean(body.timeline, 80);
    const message = clean(body.message, 4000);
    const consent = body.consent === true;

    const service = services.find((item) => item.slug === serviceSlug);
    const intentOption = leadIntents.find((item) => item.value === intent);

    const errors: string[] = [];
    if (fullName.length < 2) errors.push("Please provide your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Please provide a valid email address.");
    if (phone && !/^[+\d\s().-]{7,40}$/.test(phone)) errors.push("Please provide a valid phone number.");
    if (message.length < 10) errors.push("Please describe your project requirements in at least 10 characters.");
    if (!service) errors.push("Please select a valid service.");
    if (!intentOption) errors.push("Please select a valid inquiry type.");
    if (budget && !budgetOptions.includes(budget)) errors.push("Please select a valid budget range.");
    if (timeline && !timelineOptions.includes(timeline)) errors.push("Please select a valid timeline.");
    if (!consent) errors.push("Consent is required to submit your inquiry.");

    if (errors.length > 0 || !service || !intentOption) {
      return NextResponse.json(
        { ok: false, error: errors[0] || "Please check the form and try again." },
        { status: 400 }
      );
    }

    const payload = {
      fullName,
      email,
      phone,
      company,
      service: service.slug,
      serviceName: service.name,
      intent: intentOption.value,
      intentLabel: intentOption.label,
      budget: budget || "Not specified",
      timeline: timeline || "Not specified",
      message,
      consent: true,
      source: "website_inquiry_form",
      submittedAt: new Date().toISOString(),
    };

    const whatsappUrl = buildWhatsappUrl(payload);
    const delivered = await deliverLead(payload);

    if (!delivered) {
      return NextResponse.json(
        {
          ok: false,
          error: "Online inquiry delivery is not configured yet.",
          whatsappUrl,
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong while processing your inquiry. Please try WhatsApp or email." },
      { status: 500 }
    );
  }
}
