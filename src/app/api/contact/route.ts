import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const ALLOWED_INTERESTS = new Set([
  "Rental Management",
  "Lodging",
  "Real Estate",
  "General Inquiry",
]);

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  interest?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const interest = typeof body.interest === "string" ? body.interest : "";

  if (!name || name.length > 200) {
    return NextResponse.json({ error: "Please provide your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320) {
    return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  }
  if (!message || message.length > 5000) {
    return NextResponse.json({ error: "Please include a message." }, { status: 400 });
  }
  if (!ALLOWED_INTERESTS.has(interest)) {
    return NextResponse.json({ error: "Invalid interest selection." }, { status: 400 });
  }
  if (phone.length > 30) {
    return NextResponse.json({ error: "Phone number is too long." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "flucks.dev@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "UrbanGuest <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not configured");
    return NextResponse.json(
      { error: "Email service is not configured. Please email us directly." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);

  const subject = `New ${interest} inquiry from ${name}`;
  const html = `
    <div style="font-family: -apple-system, Helvetica, Arial, sans-serif; color: #1c1c1e; max-width: 560px;">
      <h2 style="margin: 0 0 16px; font-size: 18px;">New UrbanGuest inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #6b7280; width: 120px;">Name</td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #6b7280;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        ${phone ? `<tr><td style="padding: 6px 0; color: #6b7280;">Phone</td><td style="padding: 6px 0;">${escapeHtml(phone)}</td></tr>` : ""}
        <tr><td style="padding: 6px 0; color: #6b7280;">Interest</td><td style="padding: 6px 0;">${escapeHtml(interest)}</td></tr>
      </table>
      <hr style="border: none; border-top: 1px solid #e5e0d8; margin: 20px 0;" />
      <p style="margin: 0 0 8px; color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em;">Message</p>
      <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(message)}</p>
    </div>
  `;

  const text = [
    "New UrbanGuest inquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    `Interest: ${interest}`,
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const result = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
      text,
    });

    if (result.error) {
      console.error("[contact] Resend error:", result.error);
      return NextResponse.json(
        { error: "Failed to send. Please try again in a moment." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Failed to send. Please try again in a moment." },
      { status: 500 },
    );
  }
}
