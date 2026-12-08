import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

const CODE = /^NSR-[A-Za-z0-9_-]{43}$/;
const TOKEN = /^[A-Za-z0-9_-]{43}$/;
const DEVICE = /^[A-Za-z0-9_-]{32,64}$/;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const ORDER = /^[A-Za-z0-9._:-]{1,120}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_DEVICES = 2;
const OTP_TTL = 600;
const OTP_ATTEMPTS = 5;
const RESEND_WAIT = 60;
const UPDATE_WINDOW_DAYS = 183;

function reject(status, code, extra) {
  throw Object.assign(new Error(code), { status, code, ...extra });
}

function randomToken() {
  return randomBytes(32).toString("base64url");
}

function matches(value, pattern) {
  return typeof value === "string" && pattern.test(value);
}

function sameToken(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

function normalizeEmail(value) {
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) reject(400, "invalid_email");
  return email;
}

function validDate(value) {
  if (!matches(value, DATE)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function createActivationService({ secret, adminToken, store, sendCode }) {
  if (!secret || secret.length < 32 || !adminToken || adminToken.length < 32) {
    throw new Error("Pro activation requires a signing secret and administrator token");
  }

  const mac = (scope, value) => createHmac("sha256", secret).update(scope).update("\0").update(value).digest("base64url");
  const licensePath = (id) => "nautilus:pro:v1:license:" + id;
  const sessionPath = (token) => "nautilus:pro:v1:session:" + mac("session", token);
  const challengePath = (challenge) => "nautilus:pro:v1:challenge:" + mac("challenge", challenge);

  async function readRawLicense(id) {
    if (!matches(id, TOKEN)) reject(400, "invalid_license");
    const raw = await store.read(licensePath(id));
    if (raw === null) reject(404, "license_not_found");
    return { raw, license: JSON.parse(raw) };
  }

  async function readLicense(id) {
    const { license } = await readRawLicense(id);
    if (license.revoked) reject(404, "license_not_found");
    return license;
  }

  async function updateLicense(id, update) {
    const path = licensePath(id);
    for (let attempt = 0; attempt < 12; attempt++) {
      const { raw, license } = await readRawLicense(id);
      if (license.revoked) reject(404, "license_not_found");
      const result = update(license);
      if (await store.replace(path, raw, JSON.stringify(license))) return result;
    }
    reject(503, "retry");
  }

  async function getSession(token) {
    if (!matches(token, TOKEN)) reject(401, "email_verification_required");
    const license = await store.read(sessionPath(token));
    if (license === null) reject(401, "email_verification_required");
    return license;
  }

  function requireDevice(device) {
    if (!matches(device, DEVICE)) reject(400, "invalid_device");
    return device;
  }

  async function issue(input, token) {
    if (!sameToken(mac("admin", token || ""), mac("admin", adminToken))) reject(401, "unauthorized");
    if (!matches(input.order, ORDER) || (input.updatesUntil != null && !validDate(input.updatesUntil))) reject(400, "invalid_order");
    const owner = mac("email", normalizeEmail(input.email));
    const code = "NSR-" + mac("order", input.order);
    const id = mac("license", code);
    const path = licensePath(id);
    const updatesUntil = input.updatesUntil || new Date(Date.now() + UPDATE_WINDOW_DAYS * 86_400_000).toISOString().slice(0, 10);
    const registration = { owner, updatesUntil, devices: [] };
    if (!(await store.create(path, JSON.stringify(registration)))) {
      const { license: existing } = await readRawLicense(id);
      if (existing.revoked) reject(409, "license_revoked");
      if (existing.owner !== owner || (input.updatesUntil && existing.updatesUntil !== input.updatesUntil)) reject(409, "order_already_assigned");
      return { code, updatesUntil: existing.updatesUntil };
    }
    return { code, updatesUntil };
  }

  async function revoke(input, token) {
    if (!sameToken(mac("admin", token || ""), mac("admin", adminToken))) reject(401, "unauthorized");
    const hasOrder = input?.order != null && input.order !== "";
    const hasCode = input?.code != null && input.code !== "";
    if (!hasOrder && !hasCode) reject(400, "invalid_order");
    if (hasOrder && !matches(input.order, ORDER)) reject(400, "invalid_order");
    if (hasCode && !matches(input.code, CODE)) reject(400, "invalid_redemption_code");
    const derivedCode = hasOrder ? "NSR-" + mac("order", input.order) : "";
    if (hasOrder && hasCode && !sameToken(derivedCode, input.code)) reject(400, "order_code_mismatch");
    const resolvedCode = hasCode ? input.code : derivedCode;
    const reason = typeof input?.reason === "string" ? input.reason.trim().slice(0, 120) : "";
    const id = mac("license", resolvedCode);
    const path = licensePath(id);
    for (let attempt = 0; attempt < 12; attempt++) {
      const { raw, license } = await readRawLicense(id);
      if (license.revoked) {
        return {
          revoked: true,
          alreadyRevoked: true,
          revokedAt: typeof license.revokedAt === "string" ? license.revokedAt : null,
          clearedDevices: 0,
        };
      }
      const revokedAt = new Date().toISOString();
      const clearedDevices = Array.isArray(license.devices) ? license.devices.length : 0;
      const tombstone = {
        owner: license.owner,
        updatesUntil: license.updatesUntil,
        devices: [],
        revoked: true,
        revokedAt,
        ...(reason ? { revokeReason: reason } : {}),
      };
      if (await store.replace(path, raw, JSON.stringify(tombstone))) {
        return { revoked: true, alreadyRevoked: false, revokedAt, clearedDevices };
      }
    }
    reject(503, "retry");
  }

  async function request(input) {
    const email = normalizeEmail(input.email);
    if (!matches(input.code, CODE)) reject(400, "invalid_redemption_code");
    const id = mac("license", input.code);
    const license = await readLicense(id);
    if (!sameToken(license.owner, mac("email", email))) reject(404, "license_not_found");
    const resendKey = "nautilus:pro:v1:resend:" + id;
    if (!(await store.create(resendKey, "1", RESEND_WAIT))) reject(429, "resend_wait", { retryAfter: RESEND_WAIT });
    const challenge = randomToken();
    const otp = String(randomInt(1_000_000)).padStart(6, "0");
    const cPath = challengePath(challenge);
    const entryRaw = JSON.stringify({ license: id, otp: mac("otp", challenge + ":" + otp), attempts: OTP_ATTEMPTS });
    await store.create(cPath, entryRaw, OTP_TTL);
    try {
      await sendCode(email, otp);
    } catch (err) {
      await Promise.all([
        store.replace(resendKey, "1", null).catch(() => {}),
        store.replace(cPath, entryRaw, null).catch(() => {}),
      ]);
      throw err;
    }
    return { challenge };
  }

  async function verify(input) {
    if (!matches(input.challenge, TOKEN) || !matches(input.otp, /^\d{6}$/)) reject(401, "invalid_verification_code");
    const path = challengePath(input.challenge);
    const submitted = mac("otp", input.challenge + ":" + input.otp);
    for (let attempt = 0; attempt < 12; attempt++) {
      const raw = await store.read(path);
      if (raw === null) reject(401, "invalid_verification_code");
      const entry = JSON.parse(raw);
      if (sameToken(submitted, entry.otp)) {
        if (!(await store.replace(path, raw, null))) continue;
        const token = randomToken();
        await store.create(sessionPath(token), entry.license, OTP_TTL);
        return { token };
      }
      entry.attempts--;
      if (await store.replace(path, raw, entry.attempts > 0 ? JSON.stringify(entry) : null)) {
        reject(401, "invalid_verification_code");
      }
    }
    reject(503, "retry");
  }

  async function bind(input, token) {
    const id = await getSession(token);
    const device = requireDevice(input.device);
    const name = typeof input.name === "string" ? input.name.trim().slice(0, 60) : "";
    return updateLicense(id, (license) => {
      let entry = license.devices.find((candidate) => candidate.id === device);
      if (!entry) {
        if (license.devices.length >= MAX_DEVICES) reject(409, "device_limit");
        entry = { id: device, generation: randomToken() };
        license.devices.push(entry);
      }
      entry.name = name;
      const credential = mac("device", [id, device, entry.generation].join(":"));
      return { license: id, device, token: credential, updatesUntil: license.updatesUntil };
    });
  }

  async function devices(_input, token) {
    const license = await readLicense(await getSession(token));
    return { devices: license.devices.map(({ id, name }) => ({ id, name })) };
  }

  async function unbind(input, token) {
    const id = await getSession(token);
    const device = requireDevice(input.device);
    return updateLicense(id, (license) => {
      license.devices = license.devices.filter((entry) => entry.id !== device);
      return { unbound: true };
    });
  }

  async function check(input, token) {
    const device = requireDevice(input.device);
    if (!matches(token, TOKEN)) reject(401, "device_unbound");
    const { license } = await readRawLicense(input.license);
    if (license.revoked) reject(401, "device_unbound");
    const entry = license.devices.find((candidate) => candidate.id === device);
    if (!entry || !sameToken(mac("device", [input.license, device, entry.generation].join(":")), token)) reject(401, "device_unbound");
    return { updatesUntil: license.updatesUntil };
  }

  const actions = new Map(Object.entries({ issue, revoke, request, verify, bind, devices, unbind, check }));
  return async (input, token) => {
    const handler = actions.get(input?.action);
    if (!handler) reject(400, "unknown_action");
    return handler(input, typeof token === "string" ? token : "");
  };
}
