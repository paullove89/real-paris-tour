import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { createHash, randomBytes } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const output = mkdtempSync(join(tmpdir(), "rpt-guide-test-"));
const compiled = spawnSync(process.execPath, [
  "node_modules/typescript/bin/tsc", "--ignoreConfig", "--target", "es2022",
  "--module", "commonjs", "--outDir", output, "functions/api/v1/guide-profiles/index.ts",
  "functions/api/v1/guide-profiles/manage.ts",
], { encoding: "utf8" });
assert.equal(compiled.status, 0, compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const { onRequestGet: list, onRequestPost: register } = require(join(output, "functions/api/v1/guide-profiles/index.js"));
const { onRequestPost: manage } = require(join(output, "functions/api/v1/guide-profiles/manage.js"));
process.on("exit", () => rmSync(output, { recursive: true, force: true }));

const origin = "https://rpt.test";
function setup() {
  const sqlite = new DatabaseSync(":memory:");
  for (const migration of ["0001_guide_directory.sql", "0002_guide_directory_invites.sql", "0003_guide_public_details_revision.sql"]) {
    sqlite.exec(readFileSync(new URL("../migrations/" + migration, import.meta.url), "utf8"));
  }
  const db = {
    prepare(sql) {
      function bind(...params) {
        const statement = sqlite.prepare(sql);
        return {
          async first() { return statement.get(...params) ?? null; },
          async all() { return { results: statement.all(...params) }; },
          async run() { return statement.run(...params); },
        };
      }
      return { ...bind(), bind };
    },
  };
  return {
    sqlite,
    env: { DB: db, GUIDE_DIRECTORY_ENABLED: "true", GUIDE_ORIGIN: origin, GUIDE_RATE_SECRET: "test-secret-not-a-production-credential" },
  };
}

function request(body, { key, source = origin, ip = "192.0.2.1" } = {}) {
  const headers = { origin: source, "CF-Connecting-IP": ip };
  if (key) headers.authorization = "Bearer " + key;
  if (body === undefined) return new Request(origin + "/api/v1/guide-profiles", { headers });
  headers["content-type"] = "application/json";
  return new Request(origin + "/api/v1/guide-profiles", { method: "POST", headers, body: JSON.stringify(body) });
}

const profile = { displayName: "Synthetic Guide", email: "private@example.test", languages: "English, French", bio: "Paris routes by bike", consentVersion: "1", guidingLicense: "no", tourInterests: ["bike-highlights-paris", "own-proposal"], publish: false };
function issue(sqlite, { email = profile.email, expiresAt = Math.floor(Date.now() / 1000) + 60 } = {}) {
  const inviteCode = randomBytes(32).toString("hex");
  const hash = createHash("sha256").update(inviteCode).digest("hex");
  sqlite.prepare("INSERT INTO guide_directory_invites (invite_hash, intended_email, expires_at) VALUES (?, ?, ?)")
    .run(hash, email.toLowerCase(), expiresAt);
  return { inviteCode, hash };
}
const documents = async (env) => (await (await list({ env, request: request() })).json()).data;

test("server is disabled without configuration; rejects cross-site and malformed registration", async () => {
  const { env, sqlite } = setup();
  const status = (await list({ env: { ...env, GUIDE_DIRECTORY_ENABLED: undefined }, request: request() })).status;
  assert.equal(status, 503);
  const { inviteCode } = issue(sqlite);
  const invited = { ...profile, inviteCode };
  assert.equal((await register({ env, request: request(invited, { source: "https://unrelated.test" }) })).status, 403);
  assert.equal((await register({ env, request: request({ ...invited, publish: "yes" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...invited, extra: "unsafe" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...invited, bio: "é".repeat(3000) }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...invited, guidingLicense: "fake" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...invited, tourInterests: ["not-a-tour"] }, { ip: "192.0.2.2" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...invited, tourInterests: [] }, { ip: "192.0.2.2" }) })).status, 400);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM guide_directory_profiles").get().n, 0);
});

test("persistent private-by-default registration; only opt-in and approval expose the intended fields", async () => {
  const { env, sqlite } = setup();
  const { inviteCode } = issue(sqlite);
  const result = await register({ env, request: request({ ...profile, inviteCode }) });
  assert.equal(result.status, 201);
  assert.equal(result.headers.get("Cache-Control"), "no-store");
  const { data: created } = await result.json();
  assert.match(created.managementKey, /^[0-9a-f]{64}$/);
  assert.equal(created.visibility, "private");
  const record = sqlite.prepare("SELECT * FROM guide_directory_profiles").get();
  assert.notEqual(created.managementKey, record.management_hash);
  assert.equal(record.guiding_license, "no");
  assert.deepEqual(JSON.parse(record.tour_interests), profile.tourInterests);
  assert.equal(record.consent_at, null);
  assert.equal(record.approved_at, null);
  // Even an administrative approval cannot circumvent an absent opt-in.
  sqlite.prepare("UPDATE guide_directory_profiles SET approved_at = 1").run();
  assert.deepEqual(await documents(env), []);

  const key = created.managementKey;
  async function act(action, extra = {}, bearer = key) {
    return manage({ env, request: request({ action, ...extra }, { key: bearer }) });
  }
  assert.equal((await act("status", {}, "1".repeat(64))).status, 401);
  assert.equal((await act("visibility", { publish: true, consentVersion: "stale" })).status, 400);
  const allow = (await (await act("visibility", { publish: true, consentVersion: "1" })).json()).data;
  assert.equal(allow.visibility, "pending-review");
  assert.deepEqual(await documents(env), []);

  sqlite.prepare("UPDATE guide_directory_profiles SET approved_at = 2").run();
  const visible = await documents(env);
  assert.deepEqual(visible, [{ displayName: profile.displayName, languages: profile.languages, bio: profile.bio }]);
  assert.equal((await (await act("status")).json()).data.visibility, "public");
  assert.equal((await (await act("visibility", { publish: false, consentVersion: "1" })).json()).data.visibility, "private");
  assert.deepEqual(await documents(env), []);

  await act("visibility", { publish: true, consentVersion: "1" });
  assert.deepEqual(await documents(env), []);
  assert.equal((await (await act("delete")).json()).data.deleted, true);
  assert.equal((await act("status")).status, 401);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM guide_directory_profiles").get().n, 0);
});

test("initial publication consent stays pending and registration rate limiting is enforced", async () => {
  const { env, sqlite } = setup();
  const first = await register({ env, request: request({ ...profile, inviteCode: issue(sqlite).inviteCode, publish: true }) });
  assert.equal((await first.json()).data.visibility, "pending-review");
  assert.deepEqual(await documents(env), []);
  for (let i = 0; i < 4; i++) assert.equal((await register({ env, request: request({ ...profile, inviteCode: issue(sqlite).inviteCode }) })).status, 201);
  assert.equal((await register({ env, request: request(profile) })).status, 429);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM guide_directory_profiles").get().n, 5);
  assert.equal((await register({ env, request: request({ ...profile, inviteCode: issue(sqlite).inviteCode }, { ip: "192.0.2.22" }) })).status, 201);
});

test("invite-only: email binding, expiry, revocation, and one atomic redemption", async () => {
  const { env, sqlite } = setup();
  const valid = issue(sqlite);
  const expired = issue(sqlite, { expiresAt: Math.floor(Date.now() / 1000) - 1 });
  const revoked = issue(sqlite);
  sqlite.prepare("UPDATE guide_directory_invites SET revoked_at=unixepoch(), intended_email=NULL WHERE invite_hash=?")
    .run(revoked.hash);
  async function send(overrides = {}, ip = "192.0.2.1") {
    return register({ env, request: request({ ...profile, ...overrides }, { ip }) });
  }
  let generic;
  for (const data of [{}, { inviteCode: "1".repeat(64) }, { inviteCode: expired.inviteCode },
    { inviteCode: revoked.inviteCode }, { inviteCode: valid.inviteCode, email: "wrong@example.test" }]) {
    const res = await send(data);
    assert.equal(res.status, 400);
    const { error } = await res.json();
    assert.equal(error.code, "invalid_invitation");
    generic ??= error.message;
    assert.equal(error.message, generic);
  }
  const [a, b] = await Promise.all([
    send({ inviteCode: valid.inviteCode, email: "  PRIVATE@example.test  " }, "192.0.2.2"),
    send({ inviteCode: valid.inviteCode }, "192.0.2.3"),
  ]);
  assert.deepEqual([a.status, b.status].sort(), [201, 400]);
  const accepted = a.status === 201 ? a : b;
  const rejected = a.status === 400 ? a : b;
  assert.equal((await rejected.json()).error.message, generic);
  const voucher = sqlite.prepare("SELECT invite_hash, consumed_at, intended_email FROM guide_directory_invites WHERE invite_hash=?").get(valid.hash);
  assert.notEqual(voucher.invite_hash, valid.inviteCode);
  assert.notEqual(voucher.consumed_at, null);
  assert.equal(voucher.intended_email, null);
  const { data: { managementKey } } = await accepted.json();
  assert.equal((await manage({ env, request: request({ action: "delete" }, { key: managementKey }) })).status, 200);
  assert.equal((await send({ inviteCode: valid.inviteCode }, "192.0.2.4")).status, 400);
  assert.deepEqual(await documents(env), []);
});

test("owner may edit only profile display fields; changed public details need new approval", async () => {
  const { env, sqlite } = setup();
  const added = await register({ env, request: request({ ...profile, inviteCode: issue(sqlite).inviteCode, publish: true }) });
  const { data: { managementKey } } = await added.json();
  const approved = sqlite.prepare("UPDATE guide_directory_profiles SET approved_at = 1 RETURNING *").get();
  const { displayName, languages, bio } = profile;
  const old = { displayName, languages, bio };
  const act = async (data, key = managementKey) => manage({ env, request: request(data, { key }) });
  const status = (await (await act({ action: "status" })).json()).data;
  assert.deepEqual(status, { ...old, visibility: "public" });
  assert.equal((await act({ ...old, action: "details", contact_email: "tamper@example.test" })).status, 400);
  assert.equal((await act({ ...old, action: "details", email: "tamper@example.test" })).status, 400);
  assert.equal((await act({ ...old, action: "details", guidingLicense: "yes" })).status, 400);
  assert.equal((await act({ ...old, action: "details", tourInterests: [] })).status, 400);
  assert.equal((await act({ ...old, action: "details", bio: "Private email: private@example.test" })).status, 400);
  assert.equal((await act({ ...old, action: "details", displayName: "" })).status, 400);
  assert.equal((await act({ ...old, action: "details", bio: "x".repeat(501) })).status, 400);
  assert.equal((await act({ ...old, action: "details" }, "0".repeat(64))).status, 401);
  assert.deepEqual((await (await act({ ...old, action: "details" })).json()).data, status);
  const updated = { displayName: "Guide Nouvelles", languages: "French and Italian", bio: "Paris on foot." };
  const changed = await act({ ...updated, action: "details" });
  assert.deepEqual((await changed.json()).data, { ...updated, visibility: "pending-review" });
  assert.deepEqual(await documents(env), []);
  const after = sqlite.prepare("SELECT * FROM guide_directory_profiles").get();
  assert.equal(after.public_details_revision, approved.public_details_revision + 1);
  assert.equal(after.consent_at, approved.consent_at);
  assert.equal(after.contact_email, approved.contact_email);
  assert.equal(after.guiding_license, approved.guiding_license);
  assert.equal(after.tour_interests, approved.tour_interests);
  assert.equal(sqlite.prepare("UPDATE guide_directory_profiles SET approved_at=1 WHERE public_details_revision=?")
    .run(approved.public_details_revision).changes, 0);
  sqlite.prepare("UPDATE guide_directory_profiles SET approved_at=1 WHERE public_details_revision=?")
    .run(after.public_details_revision);
  assert.deepEqual(await documents(env), [updated]);
  await act({ action: "visibility", publish: false, consentVersion: "1" });
  assert.equal((await (await act({ ...old, action: "details" })).json()).data.visibility, "private");
  assert.deepEqual(await documents(env), []);
});
