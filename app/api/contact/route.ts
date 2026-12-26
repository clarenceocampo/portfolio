import { CONTACT_CONTENT } from "@/data/portfolio";
import nodemailer from "nodemailer";

const MAX_MESSAGE_LENGTH = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return Response.json({ error: "Invalid request origin." }, { status: 403 });
      }
    } catch {
      return Response.json({ error: "Invalid request origin." }, { status: 403 });
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 6000) {
    return Response.json({ error: "Message is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const website = typeof payload.website === "string" ? payload.website : "";

  if (website) return Response.json({ success: true });
  if (!name || name.length > 100) {
    return Response.json({ error: "Enter a valid name." }, { status: 400 });
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10 || message.length > MAX_MESSAGE_LENGTH) {
    return Response.json({ error: "Enter a message between 10 and 2,000 characters." }, { status: 400 });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpAppPassword = process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "");
  const recipient = CONTACT_CONTENT.channels.find(
    (channel) => channel.id === "email",
  )?.value;

  if (!smtpUser || !smtpAppPassword || !recipient) {
    return Response.json(
      { error: "Message delivery is not configured." },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
      auth: {
        user: smtpUser,
        pass: smtpAppPassword,
      },
    });

    await transporter.sendMail({
      from: `Portfolio contact form <${smtpUser}>`,
      to: recipient,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch (error) {
    const smtpError = error as {
      code?: unknown;
      command?: unknown;
      responseCode?: unknown;
    };
    console.error("[contact] Gmail SMTP delivery failed", {
      code: typeof smtpError?.code === "string" ? smtpError.code : "unknown",
      command:
        typeof smtpError?.command === "string" ? smtpError.command : "unknown",
      responseCode:
        typeof smtpError?.responseCode === "number"
          ? smtpError.responseCode
          : undefined,
    });
    return Response.json(
      { error: "Message delivery failed." },
      { status: 502 },
    );
  }

  return Response.json({ success: true }, { status: 200 });
}
