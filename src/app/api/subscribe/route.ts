import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend nothing happened, record nothing.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, message: "Please tick the consent box to continue." }, { status: 400 });
  }

  const endpoint = process.env.SUBSCRIBE_ENDPOINT;
  if (!endpoint) {
    return NextResponse.json({ ok: false, message: "Sign-ups aren't open yet." }, { status: 503 });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        source: typeof body.source === "string" ? body.source : "site",
        product: typeof body.product === "string" ? body.product : undefined,
        consent: true,
        consentAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, message: "We couldn't save your sign-up. Please try again later." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true, message: "Thank you. You're on the early-access list." });
  } catch {
    return NextResponse.json(
      { ok: false, message: "We couldn't save your sign-up. Please try again later." },
      { status: 502 },
    );
  }
}
