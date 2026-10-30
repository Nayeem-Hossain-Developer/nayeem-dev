import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { siteConfig } from "@data/site";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  subject: z.string().trim().min(1).max(120).optional().default("New project inquiry"),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(10, "Please add a little more detail (10+ characters).").max(5000),
  consent: z.union([z.boolean(), z.literal("true"), z.literal("false"), z.literal("on")]).optional(),
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().optional(),
});

type ContactPayload = z.infer<typeof contactSchema>;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const MIN_FILL_TIME_MS = 2500;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(identifier: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  if (!entry || entry.resetAt < now) {
    rateLimitStore.set(identifier, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function getClientIdentifier(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    const errors = {
      name: flattened.name?.[0],
      email: flattened.email?.[0],
      message: flattened.message?.[0],
    };

    return NextResponse.json(
      { ok: false, message: "Please fix the highlighted fields.", errors },
      { status: 400 },
    );
  }

  const payload = parsed.data as ContactPayload;

  // Honeypot: pretend everything is fine so bots do not retry.
  if (payload.website) {
    return NextResponse.json({ ok: true, message: "Thanks — your message has been received." });
  }

  // Bots usually submit instantly.
  if (
    typeof payload.startedAt === "number" &&
    Date.now() - payload.startedAt < MIN_FILL_TIME_MS
  ) {
    return NextResponse.json({ ok: true, message: "Thanks — your message has been received." });
  }

  if (isRateLimited(getClientIdentifier(request))) {
    return NextResponse.json(
      { ok: false, message: "Too many messages from this device. Please try again shortly." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    return NextResponse.json(
      {
        ok: false,
        message: "Direct delivery is not configured yet — please use the email link below.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to,
      replyTo: payload.email,
      subject: `Portfolio enquiry — ${payload.subject}`,
      text: [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Subject: ${payload.subject}`,
        `Budget: ${payload.budget || "Not provided"}`,
        `Timeline: ${payload.timeline || "Not provided"}`,
        "",
        payload.message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { ok: false, message: "Delivery failed. Please email me directly instead." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: `Thanks ${payload.name.split(" ")[0]} — your message is on its way. I usually reply within one business day.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: `Delivery failed. Please email ${siteConfig.email} directly instead.`,
      },
      { status: 502 },
    );
  }
}
