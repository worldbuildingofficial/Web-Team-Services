import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { contactEnquirySchema } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries sent from your network. Please wait a few minutes or contact us directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactEnquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Anti-spam: honeypot + minimum human interaction time check
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }

    if (
      typeof data.formStartedAt === "number" &&
      Date.now() - data.formStartedAt < 1200
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Submission was sent too quickly. Please review your details and submit again.",
        },
        { status: 400 }
      );
    }

    const enquiryId = `WTS-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
    const record = {
      id: enquiryId,
      receivedAt: new Date().toISOString(),
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      company: data.company || null,
      service: data.service,
      budget: data.budget || null,
      description: data.description,
    };

    const deliveredChannels: string[] = [];
    const deliveryErrors: string[] = [];

    // 1. Optional Resend Email Delivery
    const resendApiKey = process.env.RESEND_API_KEY;
    const enquiryToEmail = process.env.ENQUIRY_TO_EMAIL;
    const enquiryFromEmail =
      process.env.ENQUIRY_FROM_EMAIL || "onboarding@resend.dev";

    if (resendApiKey && enquiryToEmail) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: enquiryFromEmail,
            to: [enquiryToEmail],
            reply_to: data.email,
            subject: `[WEB TEAM SERVICES] New ${data.service} Enquiry (${enquiryId})`,
            text: [
              `Enquiry ID: ${enquiryId}`,
              `Received: ${record.receivedAt}`,
              `Full Name: ${data.fullName}`,
              `Phone: ${data.phone}`,
              `Email: ${data.email}`,
              `Company: ${data.company || "Not provided"}`,
              `Required Service: ${data.service}`,
              `Project Budget: ${data.budget || "Not specified"}`,
              ``,
              `Project Description:`,
              data.description,
            ].join("\n"),
          }),
        });

        if (res.ok) {
          deliveredChannels.push("email");
        } else {
          deliveryErrors.push(`Email provider status ${res.status}`);
        }
      } catch {
        deliveryErrors.push("Email delivery network failure");
      }
    }

    // 2. Optional Webhook Delivery (Slack / Discord / CRM / Zapier / n8n)
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
        });
        if (res.ok) {
          deliveredChannels.push("webhook");
        } else {
          deliveryErrors.push(`Webhook status ${res.status}`);
        }
      } catch {
        deliveryErrors.push("Webhook request failed");
      }
    }

    // 3. Server-side JSONL persistence when filesystem is writable
    try {
      const dataDir = path.join(process.cwd(), "data");
      await fs.mkdir(dataDir, { recursive: true });
      const filePath = path.join(dataDir, "enquiries.jsonl");
      await fs.appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
      deliveredChannels.push("server-storage");
    } catch {
      // Read-only serverless filesystems will skip local disk persistence
    }

    if (deliveredChannels.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Enquiry delivery service is currently unavailable. Please send your project details directly via WhatsApp using the button below.",
          details: deliveryErrors,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: enquiryId,
        message:
          "Thank you. Your project enquiry has been received by WEB TEAM SERVICES. Our team will reach out shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "An unexpected server error occurred while processing your enquiry. Please try WhatsApp below.",
      },
      { status: 500 }
    );
  }
}
