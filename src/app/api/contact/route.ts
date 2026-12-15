import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = { name?: unknown; email?: unknown; message?: unknown; company?: unknown };

const LIMITS = { name: 100, email: 254, message: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FALLBACK_FROM = "onboarding@resend.dev";

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Accepts "addr@x.com", "Name <addr@x.com>" or quoted values, and returns a bare address.
function resolveSenderAddress(raw: string | undefined): string {
  const value = (raw ?? "").trim().replace(/^["']|["']$/g, "");
  const match = value.match(/<([^>]+)>/);
  const candidate = (match ? match[1] : value).trim();
  return EMAIL_RE.test(candidate) ? candidate : FALLBACK_FROM;
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill the hidden "company" field.
  if (clean(body.company)) {
    return NextResponse.json({ ok: true });
  }

  // Strip line breaks from the name so it cannot inject email headers.
  const name = clean(body.name).replace(/[\r\n]+/g, " ");
  const email = clean(body.email);
  const message = clean(body.message);

  const errors: Record<string, string> = {};

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2 || name.length > LIMITS.name) {
    errors.name = `Name must be between 2 and ${LIMITS.name} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < 10 || message.length > LIMITS.message) {
    errors.message = `Message must be between 10 and ${LIMITS.message} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: "Please correct the highlighted fields.", errors },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = resolveSenderAddress(process.env.CONTACT_FROM_EMAIL);

  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return NextResponse.json(
      { error: "The message service is temporarily unavailable. Please email me directly." },
      { status: 503 }
    );
  }

  const subject = `New Portfolio Contact Message from ${name}`;

  const text = [
    "You received a new message from your portfolio contact form.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1f2937;line-height:1.6">
      <h2 style="margin:0 0 16px;font-size:18px;">New Portfolio Contact Message</h2>
      <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 16px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:0 0 6px;"><strong>Message:</strong></p>
      <div style="white-space:pre-wrap;border-left:3px solid #10b981;padding:8px 12px;background:#f9fafb;">${escapeHtml(message)}</div>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Portfolio Contact <${from}>`,
        to: [to],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      console.error("Resend API error:", res.status, await res.text());
      return NextResponse.json(
        { error: "We could not send your message right now. Please try again in a moment." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Contact email failed:", err);
    return NextResponse.json(
      { error: "We could not send your message right now. Please try again in a moment." },
      { status: 502 }
    );
  }
}