interface Env {
  ALLOWED_ORIGINS?: string;
  CONTACT_FROM_EMAIL?: string;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface ContactSubmission {
  email: string;
  message: string;
  name: string;
  turnstileToken: string;
  website: string;
}

const recipient = "john@warnerandwoods.com";
const maxBodyBytes = 12_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function corsHeaders(origin: string): Headers {
  return new Headers({
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  });
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string,
): Response {
  const headers = corsHeaders(origin);
  headers.set("Cache-Control", "no-store");
  headers.set("Content-Type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(body), { status, headers });
}

function getSubmission(value: unknown): ContactSubmission | null {
  if (!isRecord(value)) {
    return null;
  }

  const name = typeof value.name === "string" ? value.name.trim() : "";
  const email = typeof value.email === "string" ? value.email.trim() : "";
  const message = typeof value.message === "string" ? value.message.trim() : "";
  const turnstileToken =
    typeof value.turnstileToken === "string" ? value.turnstileToken : "";
  const website = typeof value.website === "string" ? value.website.trim() : "";

  if (
    name.length === 0 ||
    name.length > 100 ||
    email.length > 254 ||
    !emailPattern.test(email) ||
    message.length === 0 ||
    message.length > 5_000 ||
    turnstileToken.length === 0 ||
    turnstileToken.length > 2_048
  ) {
    return null;
  }

  return { name, email, message, turnstileToken, website };
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const allowedOrigins = (env.ALLOWED_ORIGINS ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (!origin || !allowedOrigins.includes(origin)) {
      return Response.json({ error: "Origin is not allowed." }, { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== "POST") {
      const response = jsonResponse({ error: "Method not allowed." }, 405, origin);
      response.headers.set("Allow", "POST, OPTIONS");
      return response;
    }

    if (
      request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !==
      "application/json"
    ) {
      return jsonResponse({ error: "Expected a JSON request." }, 415, origin);
    }

    const contentLength = Number(request.headers.get("Content-Length") ?? "0");
    if (Number.isFinite(contentLength) && contentLength > maxBodyBytes) {
      return jsonResponse({ error: "Message is too large." }, 413, origin);
    }

    let rawBody: string;
    try {
      rawBody = await request.text();
    } catch {
      return jsonResponse({ error: "Could not read the message." }, 400, origin);
    }

    if (new TextEncoder().encode(rawBody).byteLength > maxBodyBytes) {
      return jsonResponse({ error: "Message is too large." }, 413, origin);
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: "Invalid JSON request." }, 400, origin);
    }

    const submission = getSubmission(body);
    if (!submission) {
      return jsonResponse(
        { error: "Please check the name, email, and message fields." },
        400,
        origin,
      );
    }

    if (submission.website) {
      return jsonResponse({ error: "Submission was not accepted." }, 400, origin);
    }

    const missingConfiguration = [
      ["TURNSTILE_SECRET_KEY", env.TURNSTILE_SECRET_KEY],
      ["RESEND_API_KEY", env.RESEND_API_KEY],
      ["CONTACT_FROM_EMAIL", env.CONTACT_FROM_EMAIL],
    ]
      .filter(([, value]) => !value)
      .map(([name]) => name);

    if (missingConfiguration.length > 0) {
      console.error("Contact Worker is missing required configuration.", {
        missing: missingConfiguration,
      });
      return jsonResponse(
        { error: "The contact service is not configured yet." },
        503,
        origin,
      );
    }

    let verificationResponse: Response;
    try {
      verificationResponse = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            secret: env.TURNSTILE_SECRET_KEY,
            response: submission.turnstileToken,
          }),
        },
      );
    } catch {
      console.error("Turnstile Siteverify request failed.");
      return jsonResponse(
        { error: "Human verification is temporarily unavailable." },
        502,
        origin,
      );
    }

    if (!verificationResponse.ok) {
      console.error("Turnstile Siteverify returned an error.", {
        status: verificationResponse.status,
      });
      return jsonResponse(
        { error: "Human verification is temporarily unavailable." },
        502,
        origin,
      );
    }

    let verification: unknown;
    try {
      verification = await verificationResponse.json();
    } catch {
      console.error("Turnstile Siteverify returned an invalid response.");
      return jsonResponse(
        { error: "Human verification is temporarily unavailable." },
        502,
        origin,
      );
    }

    const expectedHostname = new URL(origin).hostname;
    if (
      !isRecord(verification) ||
      verification.success !== true ||
      verification.action !== "contact" ||
      verification.hostname !== expectedHostname
    ) {
      return jsonResponse(
        { error: "Please complete the human verification and try again." },
        400,
        origin,
      );
    }

    let emailResponse: Response;
    try {
      emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL,
          to: [recipient],
          subject: "New website contact message",
          reply_to: submission.email,
          text: `Name: ${submission.name}\nEmail: ${submission.email}\n\n${submission.message}`,
        }),
      });
    } catch {
      console.error("Resend email request failed.");
      return jsonResponse(
        { error: "Your message could not be delivered. Please try again later." },
        502,
        origin,
      );
    }

    if (!emailResponse.ok) {
      console.error("Resend rejected the contact message.", {
        status: emailResponse.status,
      });
      return jsonResponse(
        { error: "Your message could not be delivered. Please try again later." },
        502,
        origin,
      );
    }

    return jsonResponse({ success: true }, 200, origin);
  },
};

export default worker;
