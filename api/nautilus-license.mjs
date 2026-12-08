import { createHash } from "node:crypto";
import { createActivationService } from "./_lib/nautilus-license-service.mjs";

const COMPARE_AND_SWAP = [
  "if redis.call('GET', KEYS[1]) ~= ARGV[1] then return 0 end",
  "if ARGV[2] == '' then redis.call('DEL', KEYS[1])",
  "else redis.call('SET', KEYS[1], ARGV[2], 'KEEPTTL') end",
  "return 1",
].join("\n");

const RATE_LIMIT = [
  "local n = redis.call('INCR', KEYS[1])",
  "if n == 1 then redis.call('EXPIRE', KEYS[1], tonumber(ARGV[1])) end",
  "local ttl = redis.call('TTL', KEYS[1])",
  "if ttl < 0 then ttl = tonumber(ARGV[1]); redis.call('EXPIRE', KEYS[1], ttl) end",
  "return {n, ttl}",
].join("\n");

const DEFAULT_IP_RATE_LIMIT = { bucket: "default", max: 120, windowSec: 60 };
const IP_RATE_LIMITS = new Map([
  ["request", { bucket: "request", max: 10, windowSec: 600 }],
  ["verify", { bucket: "verify", max: 30, windowSec: 600 }],
]);

function extractClientIp(headers) {
  const rawReal = headers?.["x-real-ip"];
  const real = Array.isArray(rawReal) ? rawReal[0] : rawReal;
  if (typeof real === "string" && real.trim()) return real.trim();
  const rawFwd = headers?.["x-forwarded-for"];
  const fwd = Array.isArray(rawFwd) ? rawFwd[0] : rawFwd;
  if (typeof fwd === "string" && fwd.trim()) return fwd.split(",")[0].trim();
  return "";
}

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
    async checkRateLimit(key, windowSec) {
      const res = await redis(["EVAL", RATE_LIMIT, 1, key, String(windowSec)]);
      const count = Number(Array.isArray(res) ? res[0] : res) || 0;
      const ttl = Number(Array.isArray(res) ? res[1] : windowSec);
      return { count, retryAfter: Math.max(1, Number.isFinite(ttl) && ttl > 0 ? Math.ceil(ttl) : windowSec) };
    },
  };
}

function configure(env) {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const redisToken = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !redisToken || !env.RESEND_API_KEY || !env.NAUTILUS_LICENSE_FROM) throw new Error("missing activation service configuration");
  const store = createRedisStore(url, redisToken);
  return {
    store,
    activation: createActivationService({
      secret: env.NAUTILUS_LICENSE_SECRET,
      adminToken: env.NAUTILUS_LICENSE_ADMIN_TOKEN,
      store,
      sendCode: async (email, otp) => {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: env.NAUTILUS_LICENSE_FROM,
            to: [email],
            subject: "Nautilus Spiral Pro · 邮箱验证码 / Verification code",
            text: "你的验证码是 " + otp + "，10 分钟内有效。\nYour verification code is " + otp + ". It expires in 10 minutes.",
          }),
          signal: AbortSignal.timeout(8_000),
        });
        if (!response.ok) throw new Error("verification delivery unavailable");
      },
    }),
  };
}

let runtime = null;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  let input;
  try {
    input = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!input || Array.isArray(input) || typeof input !== "object" || JSON.stringify(input).length > 4096) throw new Error();
  } catch {
    return res.status(400).json({ error: "invalid_request" });
  }
  try {
    runtime ||= configure(process.env);
    const ip = extractClientIp(req.headers);
    if (ip) {
      const rule = IP_RATE_LIMITS.get(input.action) || DEFAULT_IP_RATE_LIMIT;
      const ipHash = createHash("sha256").update(ip).digest("hex").slice(0, 16);
      const rl = await runtime.store.checkRateLimit(`nautilus:pro:v1:rl:${rule.bucket}:${ipHash}`, rule.windowSec);
      if (rl.count > rule.max) {
        res.setHeader("Retry-After", String(rl.retryAfter));
        return res.status(429).json({ error: "rate_limited" });
      }
    }
    const authorization = /^Bearer (.+)$/.exec(req.headers.authorization || "");
    const result = await runtime.activation(input, authorization?.[1]);
    return res.status(200).json(result);
  } catch (error) {
    if (Number.isFinite(error?.retryAfter) && error.retryAfter > 0) {
      res.setHeader("Retry-After", String(Math.ceil(error.retryAfter)));
    }
    return res.status(error.status || 503).json({ error: error.code || "service_unavailable" });
  }
}
