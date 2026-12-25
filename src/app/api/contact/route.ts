import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  website?: string; // honeypot field
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();
    const website = (body.website ?? "").trim();

    // Silently succeed if bot fills hidden honeypot
    if (website.length > 0) {
      return NextResponse.json({ ok: true, message: "Transmission received." }, { status: 200 });
    }

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Please write a message between 10 and 3000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || apiKey === "re_your_api_key_here") {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet (missing RESEND_API_KEY). Please email vanshkesarwanivk02@gmail.com directly.",
          code: "RESEND_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const toEmail = process.env.CONTACT_TO_EMAIL || "vanshkesarwanivk02@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio Inquiry from ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#090B0E; color:#F4F4F0; padding:32px; border-radius:12px;">
          <p style="font-size:12px; letter-spacing:0.12em; text-transform:uppercase; color:#C5F36A; margin:0 0 12px;">
            New Portfolio Transmission
          </p>
          <h2 style="margin:0 0 20px; font-size:20px; color:#F4F4F0;">Message from ${safeName}</h2>
          <p style="margin:0 0 8px; color:#92969E; font-size:14px;">
            <strong style="color:#F4F4F0;">Sender:</strong> ${safeName} (${safeEmail})
          </p>
          <div style="margin-top:20px; padding:18px; background:#111419; border:1px solid rgba(244,244,240,0.12); border-radius:8px; line-height:1.6; color:#F4F4F0;">
            ${safeMessage}
          </div>
        </div>
      `,
      text: `New Portfolio Inquiry\n\nFrom: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to dispatch email at the moment. Please try again or email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, id: data?.id, message: "Message delivered successfully." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
