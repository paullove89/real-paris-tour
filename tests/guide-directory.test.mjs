import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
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
  sqlite.exec(readFileSync(new URL("../migrations/0001_guide_directory.sql", import.meta.url), "utf8"));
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
const documents = async (env) => (await (await list({ env, request: request() })).json()).data;

test("server is disabled without configuration; rejects cross-site and malformed registration", async () => {
  const { env, sqlite } = setup();
  const status = (await list({ env: { ...env, GUIDE_DIRECTORY_ENABLED: undefined }, request: request() })).status;
  assert.equal(status, 503);
  assert.equal((await register({ env, request: request(profile, { source: "https://unrelated.test" }) })).status, 403);
  assert.equal((await register({ env, request: request({ ...profile, publish: "yes" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...profile, extra: "unsafe" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...profile, bio: "é".repeat(3000) }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...profile, guidingLicense: "fake" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...profile, tourInterests: ["not-a-tour"] }, { ip: "192.0.2.2" }) })).status, 400);
  assert.equal((await register({ env, request: request({ ...profile, tourInterests: [] }, { ip: "192.0.2.2" }) })).status, 400);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM guide_directory_profiles").get().n, 0);
});

test("persistent private-by-default registration; only opt-in and approval expose the intended fields", async () => {
  const { env, sqlite } = setup();
  const result = await register({ env, request: request(profile) });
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
  const first = await register({ env, request: request({ ...profile, publish: true }) });
  assert.equal((await first.json()).data.visibility, "pending-review");
  assert.deepEqual(await documents(env), []);
  for (let i = 0; i < 4; i++) assert.equal((await register({ env, request: request(profile) })).status, 201);
  assert.equal((await register({ env, request: request(profile) })).status, 429);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM guide_directory_profiles").get().n, 5);
  assert.equal((await register({ env, request: request(profile, { ip: "192.0.2.22" }) })).status, 201);
});
