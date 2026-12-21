import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const DEFAULT_TO_EMAIL = "dalinigba@gmail.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16384;
const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 160;
const MAX_SUBJECT_LEN = 140;
const MAX_MESSAGE_LEN = 4000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipHits = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip")?.trim() || "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function sanitizeDisplayName(value: string): string {
  return stripHeaderControls(value).replace(/[<>"\\]/g, "");
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
}

export async function POST(req: NextRequest) {
  // 1. Cross-origin relay protection
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json(
          { ok: false, error: "Origine non autorisée." },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Origine invalide." },
        { status: 403 }
      );
    }
  }

  // 2. Payload size limit
  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (!Number.isNaN(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Payload trop volumineux." },
        { status: 413 }
      );
    }
  }

  // 3. Sliding-window rate limit per IP
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Trop de requêtes. Veuillez réessayer plus tard." },
      { status: 429 }
    );
  }

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Payload trop volumineux." },
      { status: 413 }
    );
  }

  let body: ContactPayload;
  try {
    body = JSON.parse(rawBody) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  // 4. Honeypot anti-spam trap: silently accept bot submissions
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, provider: "honeypot" });
  }

  const name = typeof body.name === "string" ? sanitizeDisplayName(body.name) : "";
  const email = typeof body.email === "string" ? stripHeaderControls(body.email) : "";
  const subject =
    typeof body.subject === "string" && body.subject.trim().length > 0
      ? stripHeaderControls(body.subject).slice(0, MAX_SUBJECT_LEN)
      : "Nouveau message depuis le portfolio";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > MAX_NAME_LEN ||
    email.length > MAX_EMAIL_LEN ||
    !EMAIL_REGEX.test(email) ||
    message.length < 5 ||
    message.length > MAX_MESSAGE_LEN
  ) {
    return NextResponse.json(
      { ok: false, error: "Merci de renseigner votre nom, un email valide et un message." },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const formattedText = [
    "Nouveau message depuis le portfolio",
    "",
    `Nom : ${name}`,
    `Email : ${email}`,
    `Objet : ${subject}`,
    "",
    "Message :",
    message,
  ].join("\n");

  // Priority 1: Resend API
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: formattedText,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text();
        console.error("Resend error:", res.status, errBody);
        return NextResponse.json(
          { ok: false, error: "Impossible d'envoyer le message pour le moment." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: "resend" });
    } catch (err) {
      console.error("Resend request failed:", err);
      return NextResponse.json(
        { ok: false, error: "Impossible d'envoyer le message pour le moment." },
        { status: 502 }
      );
    }
  }

  // Priority 2: SMTP (Gmail App Password or generic SMTP)
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    try {
      const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
      const smtpPort = Number(process.env.SMTP_PORT || "465");
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: toEmail,
        replyTo: `"${name}" <${email}>`,
        subject: `[Portfolio] ${subject}`,
        text: formattedText,
      });

      return NextResponse.json({ ok: true, provider: "smtp" });
    } catch (err) {
      console.error("SMTP send failed:", err);
      return NextResponse.json(
        { ok: false, error: "Impossible d'envoyer le message pour le moment." },
        { status: 502 }
      );
    }
  }

  // Priority 3: Instruct client to use FormSubmit AJAX endpoint when server credentials are unset
  return NextResponse.json({ ok: false, fallback: "formsubmit" });
}
