import { NextRequest, NextResponse } from "next/server";

// Set LEMONSQUEEZY_WEBHOOK_SECRET in Coolify env vars
const WEBHOOK_SECRET = process.env.LEMONSQUEEZY_WEBHOOK_SECRET ?? "";

function verifySignature(body: string, signature: string): boolean {
  if (!WEBHOOK_SECRET) return true;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { createHmac, timingSafeEqual } = require("crypto") as typeof import("crypto");
  const hmac = createHmac("sha256", WEBHOOK_SECRET).update(body).digest("hex");
  try {
    return timingSafeEqual(Buffer.from(hmac), Buffer.from(signature));
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-signature") ?? "";

  if (!verifySignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const eventName = (payload.meta as Record<string, unknown>)?.event_name as string;

  switch (eventName) {
    case "order_created":
    case "subscription_created":
    case "subscription_resumed":
      // TODO: look up user by email, set premium flag in DB
      console.log(`[LemonSqueezy] ${eventName}`);
      break;
    case "subscription_cancelled":
    case "subscription_expired":
      console.log(`[LemonSqueezy] ${eventName} — subscription ended`);
      break;
    default:
      console.log(`[LemonSqueezy] unhandled event: ${eventName}`);
  }

  return NextResponse.json({ received: true });
}
