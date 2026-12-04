import { createHmac, timingSafeEqual } from "node:crypto";
import { createActivationService } from "./_lib/nautilus-license-service.mjs";

const COMPARE_AND_SWAP = [
  "if redis.call('GET', KEYS[1]) ~= ARGV[1] then return 0 end",
  "if ARGV[2] == '' then redis.call('DEL', KEYS[1])",
  "else redis.call('SET', KEYS[1], ARGV[2], 'KEEPTTL') end",
  "return 1",
].join("\n");

function createRedisStore(url, token) {
  const redis = async (args) => {
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) throw new Error("activation storage unavailable");
    const result = await response.json();
    if (result.error) throw new Error("activation storage unavailable");
    return result.result;
  };
  return {
    read: (key) => redis(["GET", key]),
    async create(key, value, ttl) {
      const command = ["SET", key, value, "NX"];
      if (ttl) command.push("EX", ttl);
      return await redis(command) === "OK";
    },
    async replace(key, expected, value) {
      return await redis(["EVAL", COMPARE_AND_SWAP, 1, key, expected, value ?? ""]) === 1;
    },
  };
}

function verifyCreemSignature(rawBody, signature, secret) {
  if (typeof rawBody !== "string" || typeof signature !== "string" || !secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const normalized = signature.trim().toLowerCase();
  if (normalized.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(normalized, "utf8"), Buffer.from(expected, "utf8"));
}

function json(body, status = 200, extraHeaders = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}

export function createCreemWebhookHandler({
  webhookSecret,
  productId = "",
  issueLicense,
  store,
  sendLicenseEmail,
}) {
  if (!webhookSecret) throw new Error("CREEM_WEBHOOK_SECRET is required");
  return async (request) => {
    const rawBody = await request.text();
    const signature = request.headers.get("creem-signature") || "";
    if (!verifyCreemSignature(rawBody, signature, webhookSecret)) {
      return json({ error: "invalid_signature" }, 401);
    }

    let event;
    try {
      event = JSON.parse(rawBody);
    } catch {
      return json({ error: "invalid_json" }, 400);
    }

    if (event?.eventType !== "checkout.completed") {
      return json({ received: true, ignored: true });
    }

    const obj = event.object || {};
    const eventProductId = obj.product_id || obj.product?.id || "";
    if (productId && eventProductId && eventProductId !== productId) {
      return json({ received: true, ignored: true });
    }
    if (productId && !eventProductId) {
      return json({ received: true, ignored: true });
    }

    const orderId = typeof obj.order?.id === "string" && obj.order.id.trim()
      ? obj.order.id.trim()
      : (typeof obj.id === "string" ? obj.id.trim() : "");
    const email = typeof obj.customer?.email === "string" ? obj.customer.email.trim().toLowerCase() : "";
    if (!orderId || !email) {
      return json({ error: "missing_order_or_email" }, 400);
    }

    const { code, updatesUntil } = await issueLicense({ order: "creem:" + orderId, email });
    const deliveryKey = "nautilus:pro:v1:delivered:creem:" + orderId;
    if (!(await store.create(deliveryKey, "1"))) {
      return json({ received: true, delivered: false, duplicate: true });
    }

    try {
      await sendLicenseEmail({ email, code, updatesUntil, orderId });
      return json({ received: true, delivered: true });
    } catch {
      await store.replace(deliveryKey, "1", null).catch(() => {});
      return json({ error: "delivery_unavailable" }, 503);
    }
  };
}

function buildLiveHandler(env) {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const redisToken = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (
    !url ||
    !redisToken ||
    !env.RESEND_API_KEY ||
    !env.NAUTILUS_LICENSE_FROM ||
    !env.NAUTILUS_LICENSE_SECRET ||
    !env.NAUTILUS_LICENSE_ADMIN_TOKEN ||
    !env.CREEM_WEBHOOK_SECRET
  ) {
    throw new Error("missing creem webhook configuration");
  }
  const store = createRedisStore(url, redisToken);
  const service = createActivationService({
    secret: env.NAUTILUS_LICENSE_SECRET,
    adminToken: env.NAUTILUS_LICENSE_ADMIN_TOKEN,
    store,
    sendCode: async () => {},
  });
  return createCreemWebhookHandler({
    webhookSecret: env.CREEM_WEBHOOK_SECRET,
    productId: (env.CREEM_PRODUCT_ID || "").trim(),
    store,
    issueLicense: ({ order, email }) => service({ action: "issue", order, email }, env.NAUTILUS_LICENSE_ADMIN_TOKEN),
    sendLicenseEmail: async ({ email, code, updatesUntil, orderId }) => {
      const text = [
        "Thank you for purchasing Nautilus Spiral Pro!",
        "",
        `Order ID: ${orderId}`,
        `Purchase Email: ${email}`,
        `Redemption Code: ${code}`,
        `Free Updates Through: ${updatesUntil} (owned versions work forever)`,
        "",
        "How to activate in Obsidian:",
        "1. Open Nautilus Spiral Review → click the top-right Pro pill (or Settings → Nautilus Spiral → Pro).",
        "2. Click 'Online activation and devices' (or paste your NSR-... code directly).",
        "3. Enter this redemption code and your purchase email, then enter the 6-digit verification code sent to your inbox.",
        "",
        "Up to 2 devices can be active simultaneously (multiple vaults on one machine share 1 slot). You can unlink old devices anytime via email verification.",
        "",
        "---",
        "",
        "感谢购买 Nautilus Spiral Pro！",
        "",
        `订单号：${orderId}`,
        `绑定邮箱：${email}`,
        `兑换码：${code}`,
        `版本更新期至：${updatesUntil}（到期后已获取版本永久可用）`,
        "",
        "激活步骤：",
        "1. 在 Obsidian 打开螺旋复盘右上角 Pro 状态胶囊（或「设置 → Nautilus Spiral → Pro」）。",
        "2. 点击「在线激活和设备管理」（或直接粘贴 NSR-... 兑换码）。",
        "3. 输入兑换码与上方绑定邮箱，收取 6 位验证码即可完成激活（最多同时支持 2 台设备，换机可自助解绑）。",
      ].join("\n");
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.NAUTILUS_LICENSE_FROM,
          to: [email],
          subject: "Nautilus Spiral Pro · Your Redemption Code / 兑换码",
          text,
        }),
        signal: AbortSignal.timeout(8_000),
      });
      if (!response.ok) throw new Error("license delivery unavailable");
    },
  });
}

let cachedHandler = null;

export async function GET() {
  return json({ error: "method_not_allowed" }, 405, { Allow: "POST" });
}

export async function POST(request) {
  try {
    cachedHandler ||= buildLiveHandler(process.env);
    return await cachedHandler(request);
  } catch (error) {
    return json({ error: error?.code || "service_unavailable" }, error?.status || 503);
  }
}
