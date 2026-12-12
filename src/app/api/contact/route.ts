import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  organization?: string;
  inquiryType?: string;
  description?: string;
  referenceLinks?: string;
}

const VALID_CATEGORIES = new Set([
  "Beat Production",
  "Mixing & Mastering",
  "Dance / Breakbeat Production",
  "Artist Collaboration",
  "General Inquiry",
]);

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const organization = (body.organization ?? "").trim();
  const inquiryType = (body.inquiryType ?? "").trim();
  const description = (body.description ?? "").trim();
  const referenceLinks = (body.referenceLinks ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!VALID_CATEGORIES.has(inquiryType)) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid inquiry category." },
      { status: 400 }
    );
  }

  if (description.length < 15) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please include at least 15 characters describing your project.",
      },
      { status: 400 }
    );
  }

  // Optional webhook forwarding when configured via environment variables
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          inquiryType,
          description,
          referenceLinks,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Configured delivery webhook returned an error. Please reach out directly via Instagram or YouTube.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Your inquiry has been delivered to KHAKIEE's booking inbox.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to reach the configured delivery service right now. Please copy your brief and reach out via official social channels.",
        },
        { status: 502 }
      );
    }
  }

  // Honest response when no email/webhook backend is connected yet
  return NextResponse.json({
    ok: true,
    delivered: false,
    mode: "unconfigured",
    message:
      "Inquiry validated, but no email/webhook service is connected on this deployment yet. Copy your formatted brief below and send it directly via Instagram (@_khakiee_).",
  });
}
