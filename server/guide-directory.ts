interface DatabaseStatement {
  bind(...params: (number | string | null)[]): DatabaseStatement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

interface Database {
  prepare(sql: string): DatabaseStatement;
}

export type Context = {
  request: Request;
  env: { DB?: Database; GUIDE_DIRECTORY_ENABLED?: string; GUIDE_RATE_SECRET?: string; GUIDE_ORIGIN?: string };
};

export const consentVersion = "1";
const bodyLimit = 4096;

export function enabled({ env }: Context) {
  return env.GUIDE_DIRECTORY_ENABLED === "true" && !!env.DB && (env.GUIDE_RATE_SECRET?.length ?? 0) >= 32 && !!env.GUIDE_ORIGIN;
}

export function sameOrigin({ request, env }: Context) {
  return request.headers.get("Origin") === env.GUIDE_ORIGIN && new URL(request.url).origin === env.GUIDE_ORIGIN;
}

function json(payload: unknown, status: number) {
  return Response.json(payload, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}

export function success(data: unknown, status = 200) { return json({ data }, status); }
export function error(status: number, code: string, message: string) {
  return json({ error: { code, message, requestId: crypto.randomUUID() } }, status);
}
export const offline = () => error(503, "not_available", "Guide profiles are not available right now.");
export const invalid = () => error(400, "invalid_input", "Check the form fields and try again.");
export const forbidden = () => error(403, "invalid_origin", "Open the form directly on the Real Paris Tours site.");
export const notFound = () => error(401, "invalid_access", "This management key was not recognised.");

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) return null;
  if (Number(request.headers.get("content-length")) > bodyLimit || !request.body) return null;
  const reader = request.body.getReader();
  const bytes = new Uint8Array(bodyLimit);
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > bodyLimit) {
        await reader.cancel();
        return null;
      }
      bytes.set(value, length);
      length += value.length;
    }
    const value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, length)));
    return value !== null && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function hex(buffer: ArrayBuffer | Uint8Array) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

const encoder = new TextEncoder();
export function makeKey() { return hex(crypto.getRandomValues(new Uint8Array(32))); }
export async function hashKey(key: string) { return hex(await crypto.subtle.digest("SHA-256", encoder.encode(key))); }

export async function manageHash(request: Request) {
  const match = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get("Authorization") ?? "");
  return match ? hashKey(match[1]) : null;
}

export async function rateLimit({ request, env }: Context, scope: "register" | "manage") {
  const now = Math.floor(Date.now() / 1000);
  const windowSize = scope === "register" ? 3600 : 300;
  const window = Math.floor(now / windowSize);
  const key = await crypto.subtle.importKey("raw", encoder.encode(env.GUIDE_RATE_SECRET!), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const source = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const bucket = hex(await crypto.subtle.sign("HMAC", key, encoder.encode(`${scope}:${window}:${source}`)));
  const expires = (window + 1) * windowSize;
  const db = env.DB!;
  await db.prepare("DELETE FROM guide_directory_request_limits WHERE expires_at <= ?").bind(now).run();
  const row = await db.prepare(`INSERT INTO guide_directory_request_limits (bucket, expires_at, count)
    VALUES (?, ?, 1) ON CONFLICT(bucket) DO UPDATE SET count = count + 1 WHERE count < ? RETURNING count`)
    .bind(bucket, expires, scope === "register" ? 5 : 20).first<{ count: number }>();
  return row ? null : error(429, "rate_limited", "Too many attempts. Please try again later.");
}

export function clean(value: unknown, min: number, max: number) {
  if (typeof value !== "string") return null;
  const field = value.trim();
  if (field.length < min || field.length > max || /[\u0000-\u0008\u000b-\u001f\u007f]/u.test(field)) return null;
  return field;
}

export function profileDetails(body: Record<string, unknown>) {
  const displayName = clean(body.displayName, 1, 80);
  const languages = clean(body.languages, 1, 120);
  const bio = clean(body.bio, 0, 500);
  if (!displayName || !languages || bio === null) return null;
  if (/[\r\n\t]/.test(displayName + languages) || [displayName, languages, bio].some((value) => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value))) return null;
  return { displayName, languages, bio };
}
