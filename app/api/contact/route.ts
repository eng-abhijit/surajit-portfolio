import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function sendWithResend(payload: Required<ContactPayload>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY.");
  }

  const toEmail = process.env.CONTACT_TO_EMAIL ?? profile.email;
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br/>");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.email,
      subject: `Portfolio enquiry from ${payload.name}`,
      html: `<div>
        <h2>New Portfolio Message</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong><br/>${safeMessage}</p>
      </div>`
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend API error: ${details}`);
  }
}

async function sendWithFormspree(payload: Required<ContactPayload>) {
  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) {
    throw new Error("Missing FORMSPREE_ENDPOINT.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      ...payload,
      source: "portfolio-website"
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Formspree API error: ${details}`);
  }
}

export async function POST(request: Request) {
  let payload: ContactPayload = {};

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const message = payload.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { message: "Please complete name, email, and message." },
      { status: 400 }
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
  }

  try {
    if (process.env.RESEND_API_KEY) {
      await sendWithResend({ name, email, message });
      return NextResponse.json({ message: "Thanks, your message has been sent." }, { status: 200 });
    }

    if (process.env.FORMSPREE_ENDPOINT) {
      await sendWithFormspree({ name, email, message });
      return NextResponse.json({ message: "Thanks, your message has been sent." }, { status: 200 });
    }

    return NextResponse.json(
      {
        message:
          "Contact form is not configured yet. Set RESEND_API_KEY or FORMSPREE_ENDPOINT in your environment."
      },
      { status: 500 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message at the moment. Please try again."
      },
      { status: 502 }
    );
  }
}
