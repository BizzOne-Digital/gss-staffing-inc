import { after, NextResponse, type NextRequest } from "next/server";
import { registrationSchema, submissionSchema } from "@/lib/validations/registration";
import { getClientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10 * 1024;
const MIN_FILL_MS = 2500;
const noStore = { "Cache-Control": "no-store" };

const reply = (status: number, body: Record<string, unknown>, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { ...noStore, ...headers } });

export async function POST(request: NextRequest) {
  // 1. Content type
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return reply(400, { ok: false, message: "Invalid request format." });
  }

  // 2. Body size (header check + actual length check)
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return reply(413, { ok: false, message: "Your submission is too large." });

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return reply(400, { ok: false, message: "Invalid request." });
  }
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return reply(413, { ok: false, message: "Your submission is too large." });
  }

  // 3. Rate limit
  const limit = rateLimit(getClientKey(request.headers));
  if (!limit.allowed) {
    return reply(
      429,
      { ok: false, message: "Too many submissions. Please wait a few minutes and try again." },
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  // 4. Parse and validate
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, message: "Invalid request." });
  }

  const envelope = submissionSchema.safeParse(json);
  if (!envelope.success) return reply(400, { ok: false, message: "Invalid request." });

  // 5. Spam checks: filled honeypot or impossibly fast submission. Pretend success, store nothing.
  const { website, startedAt } = envelope.data;
  if ((website && website.length > 0) || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return reply(201, { ok: true });
  }

  const parsed = registrationSchema.safeParse(envelope.data.data);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return reply(400, { ok: false, message: "Please check the highlighted fields.", fieldErrors });
  }

  // 6. Store (connect only now, after validation)
  try {
    const [{ connectToDatabase }, { Registration }] = await Promise.all([
      import("@/lib/mongodb"),
      import("@/models/registration"),
    ]);
    await connectToDatabase();
    const data = parsed.data;
    await Registration.create({
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      applicantType: data.applicantType,
      workType: data.workType,
      message: data.message ?? "",
    });

    // 7. Optional email after the response is sent; failures never affect the stored record.
    after(async () => {
      const { sendRegistrationNotification } = await import("@/lib/email");
      await sendRegistrationNotification(data);
    });

    return reply(201, { ok: true });
  } catch {
    console.error("[registrations] Failed to store registration.");
    return reply(500, {
      ok: false,
      message: "We could not send your information right now. Please try again shortly.",
    });
  }
}
